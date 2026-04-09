import { ChatGoogle } from "@langchain/google";
import * as dotenv from "dotenv";

dotenv.config();

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const MODEL = process.env.MODEL;

const llm = new ChatGoogle({
  apiKey: GOOGLE_API_KEY,
  model: MODEL,
})

const response = await llm.invoke(
  "Write a one-paragraph summary of the Star Wars original trilogy using lots of big words." 
);

const response2 = await llm.invoke(
  "Go through the following paragraph and add definitions in parentheses after any words that may be confusing: " + response.text
)

console.log("Response 1: \n" + response.text);
console.log("Response 2: \n" + response2.text);