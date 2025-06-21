import { makeStyles, Button, Text } from '@fluentui/react-components';
import {
  ChevronLeftRegular,
  ChevronRightRegular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    marginTop: '2rem',
  },
  pageInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  select: {
    minWidth: '80px',
  },
});

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) => {
  const styles = useStyles();

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className={styles.container}>
      <Button
        icon={<ChevronLeftRegular />}
        appearance="subtle"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      />
      
      <div className={styles.pageInfo}>
        <Text>
          Showing {start}-{end} of {totalItems}
        </Text>
        <Text>
          Page {currentPage} of {totalPages}
        </Text>
      </div>

      <Button
        icon={<ChevronRightRegular />}
        appearance="subtle"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </div>
  );
};

export default Pagination;
