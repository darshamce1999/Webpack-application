import React from 'react'
import Button from '@mui/material/Button';
import styled from "styled-components";


export const Center = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
`;

function MUIButtonComp() {
  return <>
        <Center>MUIButtonComp</Center>
        <Button variant='contained' color='warning'>Add</Button>
    </>
}


export default MUIButtonComp