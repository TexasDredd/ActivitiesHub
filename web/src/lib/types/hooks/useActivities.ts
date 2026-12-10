import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import agent from '../api/agent'

export const useActivities = (id?: string) => {
    const queryClient = useQueryClient()

    const { data: activities, isPending } = useQuery({
        queryKey: ['activities'],
        queryFn: async () => {
            const response = await agent.get<Activity[]>('/events')
            return response.data
        },
    })

    const { data: activity, isLoading: isLoadingActivity } = useQuery({
        queryKey: ['activities', id],
        queryFn: async () => {
            const response = await agent.get<Activity>(`/events/${id}`)
            return response.data
        },
        enabled: !!id, // Only run this query if an id is provided, !!undefined == false
    })

    const updateActivity = useMutation({
        mutationFn: async (activity: Activity) => {
            console.log('Updating activity:', activity)
            await agent.put('/events', activity)
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['activities'] })
        },
    })

    const createActivity = useMutation({
        mutationFn: async (activity: Activity) => {
            console.log('Creating activity:', activity)
            await agent.post('/events', activity)
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['activities'] })
        },
    })

    const deleteActivity = useMutation({
        mutationFn: async (id: string) => {
            console.log('Deleting activity:', id)
            await agent.delete(`/events/${id}`)
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['activities'] })
        },
    })

    return {
        activities,
        isPending,
        updateActivity,
        createActivity,
        deleteActivity,
        activity,
        isLoadingActivity,
    }
}
