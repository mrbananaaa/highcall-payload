export { cn } from "cn";

export const waitmebro = async (time: number = 3000) => {
  return new Promise((resolve) => setTimeout(resolve, time));
};
