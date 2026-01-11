import * as zod from 'zod';

export const registerSchema = zod.object({
    name: zod.string().nonempty("this field is required").min(3,"min 3 char").max(10,"max 10 char"),
    email: zod.string().nonempty("this field is required").email("not valid email"),
    password:zod.string().nonempty("this field is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/),
    repassword:zod.string().nonempty("this field is required"),
    Phone:zod.string().nonempty("this field is required").regex(/^(\+2)?(01)[0-25]\d{8}$/),


}).refine((data) => data.password === data.repassword, {
    message: "password & repassword not match",
    path: ["repassword"],
});

export type RegisterSchemaValidation = zod.infer<typeof registerSchema>