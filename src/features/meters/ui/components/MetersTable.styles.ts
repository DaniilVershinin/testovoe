import styled, { css } from 'styled-components';

export const Page = styled.main`
  min-height: 100vh;
  padding: 32px;
  background: #f8f8f8;
  color: #1f2937;

  @media (max-width: 900px) {
    padding: 16px;
  }
`;

export const Shell = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: calc(100vh - 64px);
  min-height: 560px;

  @media (max-width: 900px) {
    height: calc(100vh - 32px);
  }
`;

export const Title = styled.h1`
  margin: 15px 0 16px;
  color: #1f2937;
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
`;

export const TablePanel = styled.div`
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #dfe6ef;
  border-radius: 10px;
  background: #ffffff;
`;

export const TableScroll = styled.div`
  min-height: 0;
  flex: 1;
  overflow: auto;
  scrollbar-color: #9aa5b3 transparent;
  scrollbar-width: thin;

  &::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background: #9aa5b3;
  }
`;

export const Table = styled.table`
  width: 100%;
  min-width: 1180px;
  border-collapse: separate;
  border-spacing: 0;
  color: #1f2937;
  font-size: 13px;
  line-height: 16px;
`;

export const TableHead = styled.thead``;

export const TableBody = styled.tbody``;

export const HeaderRow = styled.tr``;

export const Th = styled.th`
  position: sticky;
  top: 0;
  z-index: 1;
  height: 29px;
  padding: 0 16px;
  border-bottom: 1px solid #e2e8f0;
  background: #f0f3f7;
  color: #697386;
  font-size: 12px;
  font-weight: 500;
  text-align: left;
  white-space: nowrap;

  &:nth-child(1) {
    width: 54px;
  }

  &:nth-child(2) {
    width: 106px;
  }

  &:nth-child(3) {
    width: 144px;
  }

  &:nth-child(4) {
    width: 116px;
  }

  &:nth-child(5) {
    width: 132px;
  }

  &:nth-child(6) {
    width: 390px;
  }

  &:nth-child(7) {
    width: 260px;
  }
`;

export const ActionTh = styled(Th)`
  width: 58px;
`;

export const Tr = styled.tr<{ $isDeleting: boolean }>`
  height: 47px;
  background: #ffffff;
  transition:
    background 0.12s ease,
    opacity 0.12s ease;

  &:hover {
    background: #f7f8fa;
  }

  ${(props) =>
    props.$isDeleting &&
    css`
      opacity: 0.55;
      pointer-events: none;
    `}
`;

export const Td = styled.td`
  height: 47px;
  padding: 0 16px;
  border-bottom: 1px solid #e2e8f0;
  color: #1f2937;
  vertical-align: middle;
  white-space: nowrap;
`;

export const NumberTd = styled(Td)`
  color: #697386;
`;

export const AddressTd = styled(Td)`
  max-width: 390px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DescriptionTd = styled(Td)`
  max-width: 260px;
  overflow: hidden;
  color: #4b5565;
  text-overflow: ellipsis;
`;

export const ActionTd = styled(Td)`
  width: 58px;
  padding: 0 12px 0 8px;
  text-align: right;

  ${Tr}:not(:hover) & button {
    opacity: 0;
    pointer-events: none;
  }
`;

export const MeterType = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

export const IconSvg = styled.svg`
  width: 10px;
  height: 14px;
  flex: 0 0 auto;
`;

export const TrashSvg = styled.svg`
  width: 16px;
  height: 16px;
  fill: currentColor;
`;

export const DeleteButton = styled.button`
  display: inline-grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 0;
  border-radius: 8px;
  background: #fee2e2;
  color: #dc2626;
  cursor: pointer;
  transition:
    opacity 0.12s ease,
    background 0.12s ease;

  &:hover:not(:disabled) {
    background: #fecaca;
  }

  &:disabled {
    cursor: default;
  }
`;

export const StateRow = styled.tr``;

export const StateCell = styled.td`
  height: 240px;
  color: #697386;
  text-align: center;
`;

export const ErrorBarRoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-top: 1px solid #fecaca;
  background: #fef2f2;
  color: #dc2626;
  font-size: 13px;
`;

export const ErrorText = styled.span`
  min-width: 0;
`;

export const RetryButton = styled.button`
  border: 0;
  border-radius: 6px;
  padding: 8px 12px;
  background: #dc2626;
  color: #ffffff;
  cursor: pointer;
`;

export const PaginationBar = styled.footer`
  display: flex;
  justify-content: flex-end;
  height: 44px;
  padding: 7px 8px 6px;
  border-top: 1px solid #e2e8f0;
  background: #ffffff;
  box-shadow: 0 -4px 12px rgba(15, 23, 42, 0.06);
`;

export const PaginationNav = styled.nav`
  display: flex;
  gap: 8px;
`;

export const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 30px;
  height: 30px;
  border: 1px solid #cfd8e3;
  border-radius: 6px;
  padding: 0 9px;
  background: ${(props) => (props.$active ? '#eef2f7' : '#ffffff')};
  color: #334155;
  cursor: pointer;
  font-size: 13px;
  line-height: 18px;

  &:hover:not(:disabled) {
    background: #f8fafc;
  }

  &:disabled {
    cursor: default;
  }
`;
