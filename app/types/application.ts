export interface NewApplicationPayload{
  name:  string | undefined,
  logo: File | undefined,
  env_name: string,
    env_color: "blue" | "green" | "purple" | "orange" | "red" | null | undefined,
    env_url: string | undefined,
}

export type Sampling = {
  exceptions?: number
  requests?: number
  commands?: number
};