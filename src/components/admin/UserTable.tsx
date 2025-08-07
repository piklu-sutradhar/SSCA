import {
  makeStyles,
  Table,
  TableHeader,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  TableCellLayout,
  Button,
  Menu,
  MenuTrigger,
  MenuList,
  MenuItem,
  MenuPopover,
  tokens,
} from '@fluentui/react-components';
import { EditRegular, MoreHorizontalRegular } from '@fluentui/react-icons';
import type { User } from '../../types';

const useStyles = makeStyles({
  table: {
    width: '100%',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  status: {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: tokens.borderRadiusSmall,
  },
  active: {
    backgroundColor: tokens.colorPaletteGreenBackground1,
    color: tokens.colorPaletteGreenForeground1,
  },
  inactive: {
    backgroundColor: tokens.colorPaletteRedBackground1,
    color: tokens.colorPaletteRedForeground1,
  },
  admin: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    padding: '2px 8px',
    borderRadius: tokens.borderRadiusSmall,
  },
});

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (userId: string) => void;
  onToggleStatus: (userId: string, isActive: boolean) => void;
  onUpdateRole: (userId: string, role: 'user' | 'admin') => void;
}

export const UserTable = ({
  users,
  onEdit,
  onDelete,
  onToggleStatus,
  onUpdateRole,
}: UserTableProps) => {
  const styles = useStyles();

  const handleDelete = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      onDelete(userId);
    }
  };

  return (
    <Table className={styles.table}>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Email</TableHeaderCell>
          <TableHeaderCell>Role</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          <TableHeaderCell>Actions</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user._id}>
            <TableCell>
              <TableCellLayout>{user.name}</TableCellLayout>
            </TableCell>
            <TableCell>
              <TableCellLayout>{user.email}</TableCellLayout>
            </TableCell>
            <TableCell>
              <TableCellLayout>
                {user.role === 'admin' ? (
                  <span className={styles.admin}>Admin</span>
                ) : (
                  'User'
                )}
              </TableCellLayout>
            </TableCell>
            <TableCell>
              <TableCellLayout>
                <span
                  className={`${styles.status} ${
                    user.isActive ? styles.active : styles.inactive
                  }`}
                >
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </TableCellLayout>
            </TableCell>
            <TableCell>
              <div className={styles.actions}>
                <Button
                  icon={<EditRegular />}
                  appearance="subtle"
                  onClick={() => onEdit(user)}
                />
                <Menu>
                  <MenuTrigger>
                    <Button
                      icon={<MoreHorizontalRegular />}
                      appearance="subtle"
                    />
                  </MenuTrigger>
                  <MenuPopover>
                    <MenuList>
                      <MenuItem onClick={() => onToggleStatus(user._id, !user.isActive)}>
                        {user.isActive ? 'Deactivate' : 'Activate'} User
                      </MenuItem>
                      <MenuItem onClick={() => onUpdateRole(user._id, user.role === 'admin' ? 'user' : 'admin')}>
                        {user.role === 'admin' ? 'Remove Admin' : 'Make Admin'}
                      </MenuItem>
                      <MenuItem onClick={() => handleDelete(user._id)}>
                        Delete User
                      </MenuItem>
                    </MenuList>
                  </MenuPopover>
                </Menu>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default UserTable;
