import styled from "styled-components";

export const KeyLabel = styled.div<{ $isVisible: boolean }>`
  position: relative;
  z-index: 40;
  top: 20px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  line-height: 22px;
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--background);
  background-color: color-mix(in oklab, var(--foreground) 90%, var(--background));
  border: 1px solid var(--primary);
  border-radius: 4px;
  box-shadow: 1px 2px 3px 2px hsl(0, 0%, 2%);
  opacity: ${({ $isVisible }) => ($isVisible ? 1 : 0)};
`;
