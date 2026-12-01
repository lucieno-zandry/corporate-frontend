import { useAddTeamMember } from "../../hooks/use-add-team-member";
import { useFilteredTeam } from "../../hooks/use-filtered-team";
import { TeamDirectoryView } from "./team-directory-view";
import { AddMemberFormValues } from "../add-member-form/add-member-form";

export const TeamDirectory = () => {
    const { filteredTeam, error, isPending } = useFilteredTeam();
    const { isPending: isAddTeamPending, mutate } = useAddTeamMember();

    const handleAddTeamSubmit = ({ name, role }: AddMemberFormValues) => {
        mutate({ name, role })
    }

    return <TeamDirectoryView
        team={filteredTeam}
        error={error}
        isPending={isPending}
        isAddTeamPending={isAddTeamPending}
        onAddTeamSubmit={handleAddTeamSubmit}
    />
}