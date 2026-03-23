import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactDetails {
    phoneNumbers: Array<[string, string]>;
    socialLinks: Array<[string, string]>;
    emails: Array<[string, string]>;
    websites: Array<[string, string]>;
}
export interface Profile {
    principal: Principal;
    name: string;
    role: string;
    consultant: Consultant;
}
export interface OfficeLocation {
    city: string;
    address: string;
}
export interface SiteInfo {
    description: string;
    logoUrl: string;
    companyName: string;
}
export interface Consultant {
    name: string;
    email: string;
    specialization: string;
    phone: string;
}
export interface backendInterface {
    getConsultants(): Promise<Array<Consultant>>;
    getContactDetails(): Promise<ContactDetails>;
    getOfficeLocations(): Promise<Array<OfficeLocation>>;
    getProfile(caller: Principal): Promise<Profile | null>;
    getSiteInfo(): Promise<SiteInfo>;
    isRegistered(): Promise<boolean>;
}
