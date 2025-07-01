import { Menu, MenuButton, Button, MenuList, MenuItem } from '@chakra-ui/react'
import React from 'react'
import { BsChevronDown } from 'react-icons/bs'
interface props{
    onSelectSortOrder:(sortorder:string)=>void;

}
const sortSelector = ({onSelectSortOrder}:props) => {
    const sortOrders=[
        {value:'Relevance',label:'Relevance'},
        {value:'-added',label:'Date added'},
        {value:'name',label:'Name'},
        {value:'-released',label:'Release date'},
        {value:'-metacritic',label:'populerity'},
        {value:'-rating',label:'Average rating'},
    ]
  return (
 <Menu>
     <MenuButton as={Button} rightIcon={<BsChevronDown />}>
    order by: Relevance
     </MenuButton>
     <MenuList>
      {sortOrders.map((order)=><MenuItem onClick={()=>{onSelectSortOrder(order.value)}} key={order.value} value={order.value}>{order.label}</MenuItem>)}
     </MenuList>
 </Menu>
   )
}

export default sortSelector