export { cn } from "cn";

export const waitmebro = async (time: number = 3000) => {
  return new Promise((resolve) => setTimeout(resolve, time));
};

export const getRandomInt = (min: number, max: number): number => {
  min = Math.ceil(min);
  max = Math.floor(max);

  return Math.floor(Math.random() * (max - min + 1)) + min;
};
