import styled, { keyframes } from 'styled-components';
import type { NotificationType } from '@/store/slices/notifications';

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const typeStyles: Record<NotificationType, string> = {
  success: `
    background: rgba(39, 174, 96, 0.15);
    border-color: rgba(39, 174, 96, 0.5);
    color: #2ecc71;
    & .icon { background: rgba(39, 174, 96, 0.3); }
  `,
  error: `
    background: rgba(231, 76, 60, 0.15);
    border-color: rgba(231, 76, 60, 0.5);
    color: #e74c3c;
    & .icon { background: rgba(231, 76, 60, 0.3); }
  `,
  info: `
    background: rgba(52, 152, 219, 0.15);
    border-color: rgba(52, 152, 219, 0.5);
    color: #3498db;
    & .icon { background: rgba(52, 152, 219, 0.3); }
  `,
  warning: `
    background: rgba(241, 196, 15, 0.15);
    border-color: rgba(241, 196, 15, 0.5);
    color: #f1c40f;
    & .icon { background: rgba(241, 196, 15, 0.3); }
  `,
};

export const Container = styled.div`
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 400px;
  pointer-events: none;

  & > * {
    pointer-events: auto;
  }
`;

export const Item = styled.div<{ $type: NotificationType }>`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  animation: ${slideIn} 0.3s ease-out;
  ${({ $type }) => typeStyles[$type]}
`;

export const Icon = styled.span`
  flex-shrink: 0;
  width: 1.5rem;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 0.75rem;
  font-weight: bold;
`;

export const Content = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const Title = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
`;

export const Message = styled.span`
  font-size: 0.875rem;
  line-height: 1.4;
`;

export const DismissButton = styled.button`
  flex-shrink: 0;
  padding: 0;
  background: none;
  border: none;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  opacity: 0.7;
  color: inherit;

  &:hover {
    opacity: 1;
  }
`;
