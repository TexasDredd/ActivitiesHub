import { Grid, Typography } from '@mui/material'
import ActivityList from './ActivityList'
import ActivityDetail from '../details/ActivityDetail'
import ActivityForm from '../form/ActivityForm'
import { useActivities } from '../../../lib/types/hooks/useActivities'

export default function ActivityDashboard() {
    const { activities, isPending } = useActivities()

    if (!activities || isPending) return <Typography>Loading...</Typography>

    return (
        <Grid container spacing={3}>
            <Grid size={7}>
                <ActivityList
                    activities={activities}
                    selectActivity={selectActivity}
                />
            </Grid>
            <Grid size={5}>
                {selectedActivity && !editMode && (
                    <ActivityDetail
                        selectedActivity={selectedActivity}
                        cancelSelectActivity={cancelSelectActivity}
                        openForm={openForm}
                    />
                )}
                {editMode && (
                    <ActivityForm
                        closeForm={closeForm}
                        activity={selectedActivity}
                    />
                )}
            </Grid>
        </Grid>
    )
}
