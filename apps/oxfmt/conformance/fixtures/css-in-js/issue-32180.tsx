import { css } from 'styled-components';

export const a = css`
  ${A}:hover > &,
  [${B}] > & {
    color: red;
  }
`;

export const b = styled.div`
  ${A}:focus,
  [${B}] {
    color: red;
  }
`;
