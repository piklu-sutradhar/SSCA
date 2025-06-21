import { useState, useEffect, useMemo } from 'react';
import {
  makeStyles,
  Title1,
  Text,
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogActions,
  Button,
  Input,
  Field,
} from '@fluentui/react-components';
import { LoadingState } from '../../components/common/LoadingState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Pagination from '../../components/common/Pagination';
import UserTable from '../../components/admin/UserTable';
import UserFilterBar from '../../components/admin/UserFilterBar';
import type { User } from '../../types';
import userService from '../../services/api/userService';

const useStyles = makeStyles({
  root: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
});

type UserRole = 'user' | 'admin';

interface FormData {
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}

interface ConfirmAction {
  type: 'delete' | 'role' | 'status';
  userId: string;
  role?: UserRole;
  isActive?: boolean;
}

const ITEMS_PER_PAGE = 10;

const UserManagement = () => {
  const styles = useStyles();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    role: 'user',
    isActive: true,
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [searchTerm, roleFilter, statusFilter]);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const response = await userService.getAllUsers();
      if (response.success && response.data) {
        setUsers(response.data);
        setError('');
      } else {
        setError('Failed to fetch users');
      }
    } catch {
      setError('An error occurred while fetching users');
    }
    setIsLoading(false);
  };

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = searchTerm
        ? user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
        : true;

      const matchesRole = roleFilter ? user.role === roleFilter : true;

      const matchesStatus = statusFilter
        ? (statusFilter === 'active' && user.isActive) ||
          (statusFilter === 'inactive' && !user.isActive)
        : true;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, statusFilter]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredUsers.slice(start, end);
  }, [filteredUsers, currentPage]);

  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setRoleFilter('');
    setStatusFilter('');
    setCurrentPage(1);
  };

  // ... (rest of the handlers remain the same)

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    });
    setIsFormOpen(true);
  };

  const handleDelete = async (userId: string) => {
    setConfirmAction({
      type: 'delete',
      userId,
    });
  };

  const handleToggleStatus = async (userId: string, isActive: boolean) => {
    setConfirmAction({
      type: 'status',
      userId,
      isActive,
    });
  };

  const handleUpdateRole = async (userId: string, role: UserRole) => {
    setConfirmAction({
      type: 'role',
      userId,
      role,
    });
  };

  const handleConfirmAction = async () => {
    if (!confirmAction) return;

    try {
      let success = false;
      let deleteResponse;
      let statusResponse;
      let roleResponse;

      switch (confirmAction.type) {
        case 'delete':
          deleteResponse = await userService.deleteUser(confirmAction.userId);
          success = deleteResponse.success;
          break;

        case 'status':
          if (typeof confirmAction.isActive === 'boolean') {
            statusResponse = await userService.toggleUserStatus(
              confirmAction.userId,
              confirmAction.isActive
            );
            success = statusResponse.success;
          }
          break;

        case 'role':
          if (confirmAction.role) {
            roleResponse = await userService.updateUserRole(
              confirmAction.userId,
              confirmAction.role
            );
            success = roleResponse.success;
          }
          break;
      }

      if (success) {
        await fetchUsers();
      } else {
        setError(`Failed to ${confirmAction.type} user`);
      }
    } catch {
      setError(`An error occurred while performing the action`);
    }

    setConfirmAction(null);
  };

  const getConfirmDialogProps = () => {
    if (!confirmAction) return null;

    const user = users.find(u => u._id === confirmAction.userId);
    if (!user) return null;

    switch (confirmAction.type) {
      case 'delete':
        return {
          title: 'Confirm Delete',
          message: `Are you sure you want to delete ${user.name}? This action cannot be undone.`,
          confirmLabel: 'Delete',
          confirmAppearance: 'primary' as const,
        };

      case 'status':
        return {
          title: 'Confirm Status Change',
          message: `Are you sure you want to ${confirmAction.isActive ? 'activate' : 'deactivate'} ${user.name}?`,
          confirmLabel: confirmAction.isActive ? 'Activate' : 'Deactivate',
          confirmAppearance: 'primary' as const,
        };

      case 'role':
        return {
          title: 'Confirm Role Change',
          message: `Are you sure you want to change ${user.name}'s role to ${confirmAction.role}?`,
          confirmLabel: 'Change Role',
          confirmAppearance: 'primary' as const,
        };

      default:
        return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUser) {
      try {
        const response = await userService.updateUser(selectedUser._id, formData);
        if (response.success) {
          setIsFormOpen(false);
          await fetchUsers();
        } else {
          setError('Failed to update user');
        }
      } catch {
        setError('An error occurred while updating the user');
      }
    }
  };

  const dialogProps = getConfirmDialogProps();

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title1>User Management</Title1>
        <Text>Manage community members and their roles</Text>
      </div>

      <UserFilterBar
        searchTerm={searchTerm}
        roleFilter={roleFilter}
        statusFilter={statusFilter}
        onSearchChange={setSearchTerm}
        onRoleFilterChange={setRoleFilter}
        onStatusFilterChange={setStatusFilter}
        onClearFilters={handleClearFilters}
      />

      <LoadingState isLoading={isLoading} error={error}>
        <UserTable
          users={paginatedUsers}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
          onUpdateRole={handleUpdateRole}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredUsers.length}
          pageSize={ITEMS_PER_PAGE}
          onPageChange={handlePageChange}
        />
      </LoadingState>

      {dialogProps && (
        <ConfirmDialog
          open={Boolean(confirmAction)}
          onConfirm={handleConfirmAction}
          onCancel={() => setConfirmAction(null)}
          {...dialogProps}
        />
      )}

      <Dialog open={isFormOpen} onOpenChange={(_, { open }) => setIsFormOpen(open)}>
        <DialogSurface>
          <form onSubmit={handleSubmit}>
            <DialogTitle>Edit User</DialogTitle>
            <DialogBody>
              <div className={styles.form}>
                <Field label="Name">
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </Field>
                <Field label="Email">
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </Field>
              </div>
            </DialogBody>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setIsFormOpen(false)}>
                Cancel
              </Button>
              <Button appearance="primary" type="submit">
                Save Changes
              </Button>
            </DialogActions>
          </form>
        </DialogSurface>
      </Dialog>
    </div>
  );
};

export default UserManagement;
