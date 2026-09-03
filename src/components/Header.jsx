import React from "react";
import styled from "styled-components";

const HeaderBox = styled.header`
  background: #212529;
  color: white;
  padding: 20px 0;
`;

const HeaderTitle = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
`;

const HeaderText = styled.p`
  margin: 5px 0 0;
  color: #ced4da;
`;

function Header() {
  return (
    <HeaderBox>
      <div className="container">
        <HeaderTitle>Student Task Manager</HeaderTitle>
        <HeaderText>Keep track of your study tasks</HeaderText>
      </div>
    </HeaderBox>
  );
}

export default Header;