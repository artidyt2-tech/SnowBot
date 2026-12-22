import { SlashCommandBuilder } from 'discord.js';
import { InteractionHelper } from '../../utils/interactionHelper.js';
import { getSnowSpecialReply } from '../../utils/snowPersona.js';

const NOT_CONNECTED_REPLY = 'No tengo un modelo de conversación conectado, we. Por ahora solo puedo contestarte algunas cosas muy puntuales.';

export default {
  data: new SlashCommandBuilder()
    .setName('pregunta')
    .setDescription('Hazle una pregunta a Snow.')
    .addStringOption((option) =>
      option
        .setName('texto')
        .setDescription('Escribe tu pregunta para Snow.')
        .setRequired(true),
    ),
  category: 'Fun',

  async execute(interaction) {
    const question = interaction.options.getString('texto', true);
    const response = getSnowSpecialReply(question, { assumeQuestion: true }) || NOT_CONNECTED_REPLY;

    await InteractionHelper.safeReply(interaction, { content: response });
  },
};
