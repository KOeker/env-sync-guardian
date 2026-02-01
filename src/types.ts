export interface MasterKey {
  key: string;
  index: number;
  comment: string | null;
  hasEmptyLineBeforeComment: boolean;
}

export interface Config {
  masterEnv: string;
  autoDiscover: boolean;
  additionalEnvFiles: string[];
  ignore: string[];
}
