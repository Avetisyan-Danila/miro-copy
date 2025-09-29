import { Button } from '@/shared/ui/kit/button'
import { BoardsSearchInput } from './ui/boards-search-input'
import { useBoardsList } from './model/use-boards-list'
import { useBoardsFilters } from './model/use-boards-filters'
import { useDebouncedValue } from '@/shared/lib/react'
import { useCreateBoard } from './model/use-create-board'
import { PlusIcon } from 'lucide-react'
import {
	BoardsListLayoutContent,
	BoardsListLayout,
	BoardsListLayoutFilters,
	BoardsListLayoutHeader,
} from './ui/boards-list-layout'
import { ViewModeToggle, type ViewMode } from './ui/view-mode-toggle'
import { useState } from 'react'
import { BoardsSortSelect } from './ui/boards-sort-select'
import { BoardItem } from './compose/board-item'
import { BoardCard } from './compose/board-card'
import { BoardsSidebar } from './ui/boards-sidebar'
import {
	TemplatesGallery,
	TemplatesModal,
	useTemplatesModal,
} from '@/features/board-templates'

function BoardsListPage() {
	const boardsFilters = useBoardsFilters()
	const boardsQuery = useBoardsList({
		sort: boardsFilters.sort,
		search: useDebouncedValue(boardsFilters.search, 300),
	})

	const templatesModal = useTemplatesModal()

	const createBoard = useCreateBoard()

	const [viewMode, setViewMode] = useState<ViewMode>('list')

	return (
		<>
			<BoardsListLayout
				sidebar={<BoardsSidebar />}
				templates={<TemplatesGallery />}
				header={
					<BoardsListLayoutHeader
						title='Доски'
						description='Здесь вы можете просматривать и управлять своими досками'
						actions={
							<>
								<Button variant='outline' onClick={templatesModal.open}>
									Выбрать шаблон
								</Button>
								<Button
									disabled={createBoard.isPending}
									onClick={createBoard.createBoard}
								>
									<PlusIcon />
									Создать доску
								</Button>
							</>
						}
					/>
				}
				filters={
					<BoardsListLayoutFilters
						filters={
							<BoardsSearchInput
								value={boardsFilters.search}
								onChange={boardsFilters.setSearch}
							/>
						}
						sort={
							<BoardsSortSelect
								value={boardsFilters.sort}
								onValueChange={boardsFilters.setSort}
							/>
						}
						actions={
							<ViewModeToggle
								value={viewMode}
								onChange={value => setViewMode(value)}
							/>
						}
					/>
				}
			>
				<BoardsListLayoutContent
					isEmpty={boardsQuery.boards.length === 0}
					isPending={boardsQuery.isPending}
					isPendingNext={boardsQuery.isFetchingNextPage}
					cursorRef={boardsQuery.cursorRef}
					hasCursor={boardsQuery.hasNextPage}
					mode={viewMode}
					renderList={() =>
						boardsQuery.boards.map(board => (
							<BoardItem key={board.id} board={board} />
						))
					}
					renderGrid={() =>
						boardsQuery.boards.map(board => (
							<BoardCard key={board.id} board={board} />
						))
					}
				/>
			</BoardsListLayout>

			<TemplatesModal />
		</>
	)
}

export const Component = BoardsListPage
