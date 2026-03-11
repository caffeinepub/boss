import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    id: bigint;
    text: string;
    sender: SenderType;
    timestamp: Time;
}
export type Time = bigint;
export enum SenderType {
    user = "user",
    assistant = "assistant"
}
export interface backendInterface {
    clearHistory(): Promise<void>;
    getAllMessages(): Promise<Array<Message>>;
    getMessage(id: bigint): Promise<Message>;
    saveAssistantMessage(text: string): Promise<Message>;
    saveUserMessage(text: string): Promise<Message>;
}
