import {
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Typography,
} from '@mui/material'
import Link from 'react-router'

export default function ActivityDetail() {
    const activity = {} as Activity

    if (!activity) return <Typography variant="h5">Loading ...</Typography>

    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardMedia
                component="img"
                src={`./images/categoryImages/${activity.category}.jpg`}
            />
            <CardContent>
                <Typography variant="h5">{activity.title}</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 'light' }}>
                    {activity.date}
                </Typography>
                <Typography variant="body1">{activity.description}</Typography>
            </CardContent>
            <CardActions>
                <Button
                    component={Link}
                    to={`/activities/${activity.id}`}
                    color="primary"
                >
                    Edit
                </Button>
                <Button onClick={() => navigate('/activities')} color="inherit">
                    Cancel
                </Button>
            </CardActions>
        </Card>
    )
}
