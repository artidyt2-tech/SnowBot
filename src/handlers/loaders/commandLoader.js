import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { Collection } from 'discord.js';
import { logger } from '../../utils/logger.js';
import botConfig from '../../config/bot.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MAX_COMMANDS = 100;
const COMMAND_COUNT_WARN_THRESHOLD = 90;


// Discord keeps the canonical command IDs in English for compatibility, but
// exposes Spanish (Latin America) names in clients configured with es-419.
const SPANISH_COMMAND_NAMES = Object.freeze({
    'app-admin': 'solicitudes',
    autorole: 'roles_automaticos', avatar: 'avatar', balance: 'saldo',
    baseconvert: 'convertir_base', beg: 'pedir_dinero', birthday: 'cumpleanos',
    buy: 'comprar', calculate: 'calcular', claim: 'reclamar', close: 'cerrar',
    countdown: 'cuenta_regresiva', crime: 'delito', daily: 'diario', deposit: 'depositar',
    eleaderboard: 'top_economia', embedbuilder: 'editor_embed', fish: 'pescar',
    gamble: 'apostar', gcreate: 'crear_sorteo', gdelete: 'eliminar_sorteo',
    gend: 'finalizar_sorteo', generatepassword: 'generar_contrasena',
    goodbye: 'despedida', greet: 'bienvenida', greroll: 'volver_a_sortear',
    help: 'ayuda', hexcolor: 'color_hex', inventory: 'inventario', join: 'entrar',
    logging: 'registros', mine: 'minar', nowplaying: 'reproduciendo', pay: 'pagar',
    ping: 'ping', play: 'reproducir', poll: 'encuesta', randomuser: 'usuario_aleatorio',
    rob: 'robar', search: 'buscar', serverinfo: 'info_servidor',
    serverstats: 'estadisticas_servidor', shop: 'tienda', 'shop-config': 'configurar_tienda',
    slut: 'trabajo_nocturno', stats: 'estadisticas', support: 'soporte', time: 'hora',
    unixtime: 'tiempo_unix', uptime: 'tiempo_activo', userinfo: 'info_usuario',
    verification: 'verificacion', verify: 'verificar', weather: 'clima',
    wipedata: 'borrar_datos', withdraw: 'retirar', work: 'trabajar',
    apply: 'postular', ban: 'banear', cases: 'casos', commands: 'comandos',
    configwizard: 'asistente_config', count: 'contar', dm: 'mensaje_privado',
    economy: 'economia', fight: 'pelear', firstmsg: 'primer_mensaje', flip: 'moneda',
    jointocreate: 'crear_voz', kick: 'expulsar', leaderboard: 'clasificacion',
    level: 'niveles', leveladd: 'sumar_niveles', levelremove: 'quitar_niveles',
    levelset: 'establecer_nivel', lock: 'bloquear', massban: 'banear_masivo',
    masskick: 'expulsar_masivo', pregunta: 'pregunta', priority: 'prioridad',
    purge: 'limpiar', rank: 'rango', report: 'reportar', roll: 'tirar_dado',
    say: 'decir', shorten: 'acortar_url', ticket: 'tickets', timeout: 'silenciar',
    todo: 'tareas', unban: 'quitar_baneo', unlock: 'desbloquear',
    untimeout: 'quitar_silencio', usernotes: 'notas_usuario', warn: 'advertir',
    warnings: 'advertencias', setup: 'configurar', dashboard: 'panel', list: 'lista',
    add: 'agregar', remove: 'quitar', clear: 'borrar', create: 'crear',
    delete: 'eliminar', complete: 'completar', user: 'usuario', target: 'objetivo',
    reason: 'motivo', channel: 'canal', role: 'rol', amount: 'cantidad',
    duration: 'duracion', message: 'mensaje', question: 'pregunta', text: 'texto',
    title: 'titulo', description: 'descripcion', name: 'nombre', day: 'dia',
    month: 'mes', days: 'dias', limit: 'limite', status: 'estado', type: 'tipo',
    date: 'fecha', time: 'hora', timezone: 'zona_horaria', value: 'valor',
    users: 'usuarios', members: 'miembros', roles: 'roles', category: 'categoria',
    category_id: 'id_categoria', channel_name: 'nombre_canal', channel_type: 'tipo_canal',
    counter_id: 'id_contador', item_id: 'id_articulo', quantity: 'cantidad',
    anonymous: 'anonimo', application: 'solicitud', button_label: 'texto_boton',
    button_text: 'texto_boton', closed_category: 'categoria_cerrados', dm_on_close: 'dm_al_cerrar',
    delete_days: 'dias_eliminar', messageid: 'id_mensaje', panel_channel: 'canal_panel',
    panel_message: 'mensaje_panel', max_tickets_per_user: 'max_tickets_usuario',
    staff_role: 'rol_equipo', trigger_channel: 'canal_activador', user_limit: 'limite_usuarios',
    verified_role: 'rol_verificado', verification_channel: 'canal_verificacion',
    xp_cooldown: 'espera_xp', xp_max: 'xp_maximo', xp_min: 'xp_minimo',
    setrole: 'asignar_rol', prize: 'premio', winners: 'ganadores',
    option1: 'opcion_1', option2: 'opcion_2', option3: 'opcion_3', option4: 'opcion_4',
    option5: 'opcion_5', option6: 'opcion_6', option7: 'opcion_7', option8: 'opcion_8',
    option9: 'opcion_9',
    page: 'pagina', query: 'consulta', url: 'url', word: 'palabra', term: 'termino',
    index: 'indice', note: 'nota', task: 'tarea', list_id: 'id_lista',
    destination: 'destino', mode: 'modo', volume: 'volumen', position: 'posicion',
    seconds: 'segundos', minutes: 'minutos',
});

function applySpanishNameLocalizations(commandData) {
    const localize = (builder) => {
        if (!builder || typeof builder !== 'object') return;
        const localizedName = SPANISH_COMMAND_NAMES[builder.name];
        if (localizedName && typeof builder.setNameLocalizations === 'function') {
            builder.setNameLocalizations({ 'es-419': localizedName });
        }
        if (Array.isArray(builder.options)) {
            for (const nestedOption of builder.options) localize(nestedOption);
        }
    };
    localize(commandData);
}

function getSubcommandInfo(commandData) {
    const subcommands = [];
    
    if (commandData.options) {
        for (const option of commandData.options) {
if (option.type === 1) {
                subcommands.push(option.name);
} else if (option.type === 2) {
                if (option.options) {
                    for (const subOption of option.options) {
if (subOption.type === 1) {
                            subcommands.push(`${option.name}/${subOption.name}`);
                        }
                    }
                }
            }
        }
    }
    
    return subcommands;
}

async function getAllFiles(directory, fileList = []) {
    const files = await fs.readdir(directory, { withFileTypes: true });
    
    for (const file of files) {
        const filePath = path.join(directory, file.name);
        
        if (file.isDirectory()) {
            if (file.name === 'modules') {
                continue;
            }
            await getAllFiles(filePath, fileList);
        } else if (file.name.endsWith('.js')) {
            fileList.push(filePath);
        }
    }
    
    return fileList;
}

export async function loadCommands(client) {
    client.commands = new Collection();
    const commandsPath = path.join(__dirname, '../../commands');
    const commandFiles = await getAllFiles(commandsPath);
    
    logger.info(`Found ${commandFiles.length} command files to load`);
    
    const uniqueCommandNames = new Set();
    
    for (const filePath of commandFiles) {
        try {
            const normalizedPath = filePath.replace(/\\/g, '/');
            
            const commandName = path.basename(filePath, '.js');
            const commandDir = path.dirname(filePath);
            const category = path.basename(commandDir);
            
            const commandModule = await import(`file://${filePath}`);
            const command = commandModule.default || commandModule;
            applySpanishNameLocalizations(command.data);
            
            if (!command.data || !command.execute) {
                logger.warn(`Command at ${filePath} is missing required "data" or "execute" property.`);
                continue;
            }
            
            command.category = category;
            command.filePath = normalizedPath;
            
            const primaryCommandName = command.data.name;
            
            if (!uniqueCommandNames.has(primaryCommandName)) {
                uniqueCommandNames.add(primaryCommandName);
                
                client.commands.set(primaryCommandName, command);
            }
            
            const subcommands = getSubcommandInfo(command.data.toJSON());
            
            logger.info(`Loaded command: ${primaryCommandName} from ${normalizedPath} (category: ${category})`);
            
            if (subcommands.length > 0) {
                logger.info(`  - Subcommands: ${subcommands.join(', ')}`);
            }
            
        } catch (error) {
            logger.error(`Error loading command from ${filePath}:`, error);
        }
    }
    
    const commandsWithSubcommands = Array.from(client.commands.values()).filter(cmd => {
        const subcommands = getSubcommandInfo(cmd.data.toJSON());
        return subcommands.length > 0;
    });
    
    const totalSubcommands = commandsWithSubcommands.reduce((total, cmd) => {
        return total + getSubcommandInfo(cmd.data.toJSON()).length;
    }, 0);
    
    const uniqueCommands = new Set();
    for (const [name, command] of client.commands.entries()) {
        if (command.data && command.data.name) {
            uniqueCommands.add(command.data.name);
        }
    }
    
    logger.info(`Loaded ${uniqueCommands.size} commands`);
    return client.commands;
}

function collectCommandPayloads(client) {
    const commands = [];
    let totalSubcommands = 0;
    const registeredNames = new Set();

    for (const command of client.commands.values()) {
        if (!command.data || typeof command.data.toJSON !== 'function') {
            logger.warn(`Command missing data or toJSON method: ${command}`);
            continue;
        }

        const commandName = command.data.name;
        logger.debug(`Processing command for registration: ${commandName}`);

        if (registeredNames.has(commandName)) {
            logger.debug(`Skipping duplicate command: ${commandName}`);
            continue;
        }

        registeredNames.add(commandName);
        const commandJson = command.data.toJSON();
        commands.push(commandJson);
        totalSubcommands += getSubcommandInfo(commandJson).length;

        if (process.env.NODE_ENV !== 'production') {
            logger.debug(`Registering command: ${commandName}`);
        }
    }

    return { commands, totalSubcommands };
}

function validateCommands(commands) {
    const validationErrors = [];

    for (const cmd of commands) {
        if (cmd.name && cmd.name.length > 32) {
            validationErrors.push(`Command ${cmd.name} has name longer than 32 chars: "${cmd.name}" (${cmd.name.length} chars)`);
        }
        if (cmd.description && cmd.description.length > 110) {
            validationErrors.push(`Command ${cmd.name} has description longer than 110 chars: "${cmd.description}" (${cmd.description.length} chars)`);
        }

        if (!cmd.options) {
            continue;
        }

        for (const option of cmd.options) {
            if (option.name && option.name.length > 32) {
                validationErrors.push(`Command ${cmd.name} option ${option.name} has name longer than 32 chars: "${option.name}" (${option.name.length} chars)`);
            }
            if (option.description && option.description.length > 110) {
                validationErrors.push(`Command ${cmd.name} option ${option.name} has description longer than 110 chars: "${option.description}" (${option.description.length} chars)`);
            }

            if (option.choices) {
                for (const choice of option.choices) {
                    if (choice.name && choice.name.length > 110) {
                        validationErrors.push(`Command ${cmd.name} option ${option.name} choice ${choice.name} has name longer than 110 chars: "${choice.name}" (${choice.name.length} chars)`);
                    }
                    if (choice.value && choice.value.length > 100) {
                        validationErrors.push(`Command ${cmd.name} option ${option.name} choice ${choice.name} has value longer than 100 chars: "${choice.value}" (${choice.value.length} chars)`);
                    }
                }
            }

            if (!option.options) {
                continue;
            }

            for (const subOption of option.options) {
                if (subOption.name && subOption.name.length > 32) {
                    validationErrors.push(`Command ${cmd.name} subcommand ${option.name} option ${subOption.name} has name longer than 32 chars: "${subOption.name}" (${subOption.name.length} chars)`);
                }
                if (subOption.description && subOption.description.length > 110) {
                    validationErrors.push(`Command ${cmd.name} subcommand ${option.name} option ${subOption.name} has description longer than 110 chars: "${subOption.description}" (${subOption.description.length} chars)`);
                }

                if (!subOption.choices) {
                    continue;
                }

                for (const choice of subOption.choices) {
                    if (choice.name && choice.name.length > 110) {
                        validationErrors.push(`Command ${cmd.name} subcommand ${option.name} option ${subOption.name} choice ${choice.name} has name longer than 110 chars: "${choice.name}" (${choice.name.length} chars)`);
                    }
                    if (choice.value && choice.value.length > 100) {
                        validationErrors.push(`Command ${cmd.name} subcommand ${option.name} option ${subOption.name} choice ${choice.name} has value longer than 100 chars: "${choice.value}" (${choice.value.length} chars)`);
                    }
                }
            }
        }
    }

    if (validationErrors.length > 0) {
        logger.error('Command validation failed. Errors:');
        validationErrors.forEach((error) => logger.error(`  - ${error}`));
        throw new Error(`Command validation failed with ${validationErrors.length} errors`);
    }
}

function prepareCommandsForRegistration(commands) {
    if (commands.length >= COMMAND_COUNT_WARN_THRESHOLD) {
        logger.warn(`Command count (${commands.length}) is near Discord's ${MAX_COMMANDS} global command limit`);
    }

    if (commands.length <= MAX_COMMANDS) {
        return commands;
    }

    logger.warn(`Command count (${commands.length}) exceeds Discord limit (${MAX_COMMANDS}), truncating...`);
    const truncated = commands.slice(0, MAX_COMMANDS);
    logger.info(`Truncated to ${truncated.length} commands for registration`);
    return truncated;
}

async function registerGlobalCommands(client, clientId, commands, totalSubcommands) {
    if (!clientId) {
        throw new Error('CLIENT_ID is required for slash command registration');
    }

    if (!client.rest) {
        throw new Error('Discord REST client is not available for slash command registration');
    }

    logger.info(`Preparing to register ${totalSubcommands + commands.length} commands globally`);
    logger.info('Validating commands before registration...');
    validateCommands(commands);
    logger.info('Command validation passed');

    const commandsToRegister = prepareCommandsForRegistration(commands);

    if (botConfig.commands?.deleteCommands) {
        logger.info('Clearing existing global commands before registration...');
        await client.rest.put(`/applications/${clientId}/commands`, { body: [] });
    }

    logger.info(`Registering ${commandsToRegister.length} global commands...`);
    await client.rest.put(`/applications/${clientId}/commands`, { body: commandsToRegister });
    logger.info(`Successfully registered ${commandsToRegister.length} global commands`);
    logger.info('Global commands may take up to an hour to appear in all servers on first deploy');
}

export async function registerCommands(client, options = {}) {
    const { clientId = null } = options;

    try {
        const { commands, totalSubcommands } = collectCommandPayloads(client);
        await registerGlobalCommands(client, clientId, commands, totalSubcommands);
    } catch (error) {
        logger.error('Error registering commands:', error);
        throw error;
    }
}

export async function reloadCommand(client, commandName) {
    const command = client.commands.get(commandName);
    
    if (!command) {
        return { success: false, message: `Command "${commandName}" not found` };
    }
    
    try {
        const commandPath = path.resolve(command.filePath);
        const moduleUrl = pathToFileURL(commandPath);
        moduleUrl.searchParams.set('t', Date.now().toString());

        const newCommand = (await import(moduleUrl.href)).default;
        
        client.commands.set(commandName, newCommand);
        
        logger.info(`Reloaded command: ${commandName}`);
        return { success: true, message: `Successfully reloaded command "${commandName}"` };
    } catch (error) {
        logger.error(`Error reloading command "${commandName}":`, error);
        return { success: false, message: `Error reloading command: ${error.message}` };
    }
}