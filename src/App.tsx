import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import Login from '@/pages/Login';
import NotFound from '@/pages/NotFound';
import Dashboard from '@/pages/Dashboard';
import TaskList from '@/pages/TaskList';
import NewSimulation from '@/pages/NewSimulation';
import TaskDetail from '@/pages/TaskDetail';
import RealTimeMonitor from '@/pages/RealTimeMonitor';
import AlertCenter from '@/pages/AlertCenter';
import ApprovalCenter from '@/pages/ApprovalCenter';
import DeviationPanel from '@/pages/DeviationPanel';
import ReportList from '@/pages/ReportList';
import ReportViewer from '@/pages/ReportViewer';
import RecommendEngine from '@/pages/RecommendEngine';
import SystemSettings from '@/pages/SystemSettings';
import UserManagement from '@/pages/UserManagement';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'tasks', element: <TaskList /> },
      { path: 'tasks/new', element: <NewSimulation /> },
      { path: 'tasks/:id', element: <TaskDetail /> },
      { path: 'tasks/:id/monitor', element: <RealTimeMonitor /> },
      { path: 'tasks/active/monitor', element: <RealTimeMonitor /> },
      { path: 'alerts', element: <AlertCenter /> },
      { path: 'approvals', element: <ApprovalCenter /> },
      { path: 'approvals/deviation', element: <DeviationPanel /> },
      { path: 'reports', element: <ReportList /> },
      { path: 'reports/:id', element: <ReportViewer /> },
      { path: 'recommend', element: <RecommendEngine /> },
      { path: 'admin/settings', element: <SystemSettings /> },
      { path: 'admin/users', element: <UserManagement /> },
    ],
  },
  {
    path: '/404',
    element: <NotFound />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
