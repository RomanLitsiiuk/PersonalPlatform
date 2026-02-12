import React from 'react';
import styled from 'styled-components';

import { ChevronUpIcon, ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from 'lucide-react';

export type Dir = 'up' | 'right' | 'down' | 'left';

type Props = {
  onPressStart: (dir: Dir) => void;
  onPressEnd: (dir: Dir) => void;
};

export function ControlsPad({ onPressStart, onPressEnd }: Props) {
  const bind = (dir: Dir) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      onPressStart(dir);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      onPressEnd(dir);
    },
    onPointerCancel: (e: React.PointerEvent) => {
      e.preventDefault();
      onPressEnd(dir);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      e.preventDefault();
      onPressEnd(dir);
    },
  });

  return (
    <Wrap aria-label="Game controls">
      <Grid>
        <Cell />
        <Btn aria-label="Up" {...bind('up')}><ChevronUpIcon /></Btn>
        <Cell />

        <Btn aria-label="Left" {...bind('left')}><ChevronLeftIcon /></Btn>
        <Cell />
        <Btn aria-label="Right" {...bind('right')}><ChevronRightIcon /></Btn>

        <Cell />
        <Btn aria-label="Down" {...bind('down')}><ChevronDownIcon /></Btn>
        <Cell />
      </Grid>
    </Wrap>
  );
}

const Wrap = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;

  /* IMPORTANT: let the overlay receive clicks/touches */
  pointer-events: auto;
  touch-action: none;
  user-select: none;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 44px 44px 44px;
  grid-template-rows: 44px 44px 44px;
  gap: 8px;
`;

const Cell = styled.div``;

const Btn = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(0, 0, 0, 0.28);
  color: #fff;
  font-size: 22px;
  line-height: 1;
  display: grid;
  place-items: center;

  cursor: pointer;

  &:active {
    transform: translateY(1px);
    background: rgba(255, 255, 255, 0.12);
  }
`;