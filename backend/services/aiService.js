const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateTasks = async (
  projectTitle
) => {

  const prompt = `
Generate a list of development tasks for this project:

${projectTitle}

Return only the task names, one per line.
`;

  const response =
    await groq.chat.completions.create({

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      model:
        "llama-3.3-70b-versatile",

    });

  return response
    .choices[0]
    .message
    .content;

};

module.exports = {
  generateTasks,
};