import {
  makeStyles,
  Input,
  Select,
  Button,
} from '@fluentui/react-components';
import { SearchRegular, FilterRegular, DismissRegular } from '@fluentui/react-icons';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1rem',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
  },
  search: {
    flex: '1',
    minWidth: '200px',
  },
  filters: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  select: {
    minWidth: '150px',
  },
});

interface UserFilterBarProps {
  searchTerm: string;
  roleFilter: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onRoleFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onClearFilters: () => void;
}

const UserFilterBar = ({
  searchTerm,
  roleFilter,
  statusFilter,
  onSearchChange,
  onRoleFilterChange,
  onStatusFilterChange,
  onClearFilters,
}: UserFilterBarProps) => {
  const styles = useStyles();
  const hasActiveFilters = searchTerm || roleFilter || statusFilter;

  return (
    <div className={styles.container}>
      <div className={styles.search}>
        <Input
          contentBefore={<SearchRegular />}
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className={styles.filters}>
        <Select
          className={styles.select}
          icon={<FilterRegular />}
          value={roleFilter}
          onChange={(_, data) => onRoleFilterChange(data.value)}
        >
          <option value="">All Roles</option>
          <option value="user">Users</option>
          <option value="admin">Admins</option>
        </Select>
        <Select
          className={styles.select}
          icon={<FilterRegular />}
          value={statusFilter}
          onChange={(_, data) => onStatusFilterChange(data.value)}
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </Select>
        {hasActiveFilters && (
          <Button
            icon={<DismissRegular />}
            appearance="subtle"
            onClick={onClearFilters}
          >
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
};

export default UserFilterBar;
