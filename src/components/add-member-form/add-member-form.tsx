import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// 1. Define the validation rules using Zod
const addMemberSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    role: z.string().min(2, "Role must be at least 2 characters"),
});

// 2. Extract the TypeScript type from the schema automatically!
export type AddMemberFormValues = z.infer<typeof addMemberSchema>;

interface AddMemberFormProps {
    onSubmit: (data: AddMemberFormValues) => void;
    isPending: boolean;
}

export const AddMemberForm = ({ onSubmit, isPending }: AddMemberFormProps) => {
    // 3. Initialize React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AddMemberFormValues>({
        resolver: zodResolver(addMemberSchema),
    });

    // 4. Wrap the submit handler so it only fires if validation passes
    const submitHandler = handleSubmit((data) => {
        onSubmit(data);
    });

    return (
        <form onSubmit={submitHandler}>
            <div>
                <label htmlFor="member_name">Member name</label>
                <input
                    id="member_name"
                    {...register("name")} // <--- Register the input
                />
                {errors.name && <span style={{ color: 'red' }}>{errors.name.message}</span>}
            </div>

            <div>
                <label htmlFor="member_role">Member role</label>
                <input type="text" id="member_role" {...register('role')} />

                {errors.role && <span style={{ color: 'red' }}>{errors.role.message}</span>}
            </div>

            <button type="submit" disabled={isPending}>
                {isPending ? 'Adding . . .' : 'Add member'}
            </button>
        </form>
    );
}