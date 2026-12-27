import styled from 'styled-components';

export const FoodsContainer = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 16px;
  margin-top: -140px;

  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr));
  grid-gap: 24px;
  .menu-search {
    grid-column: 1 / -1;
    color: #393746;
    display: flex;
    gap: 16px;
    align-items: center;
    flex-wrap: wrap;
    padding: 16px 22px;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 4px 20px #47140912;
    input { min-width: 0; flex: 1 1 220px; border: 1px solid #adaab6; padding: 12px; border-radius: 8px; }
    button { color: #912121; background: white; padding: 8px; border: 0; text-decoration: underline; }
  }
  .footer { gap: 12px; flex-wrap: wrap; }
  img { max-width: 100%; object-fit: contain; }
`;
