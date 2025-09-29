import { rqClient } from '@/shared/api/instance'
import { useQueryClient } from '@tanstack/react-query'

export function useDeleteBoard() {
	const queryClient = useQueryClient()

	const deleteBoardsMutation = rqClient.useMutation(
		'delete',
		'/boards/{boardId}',
		{
			onSettled: async () => {
				await queryClient.invalidateQueries(
					rqClient.queryOptions('get', '/boards')
				)
			},
		}
	)

	return {
		deleteBoards: (boardId: string) =>
			deleteBoardsMutation.mutate({ params: { path: { boardId } } }),
		getIsPending: (boardId: string) =>
			deleteBoardsMutation.isPending &&
			deleteBoardsMutation.variables?.params?.path?.boardId === boardId,
	}
}
