import { HStack, Image } from '@chakra-ui/react'
import logo from '../assets/Shilan.jpg'

const NavBar = () => {
  return (
<HStack>
    <Image src={logo} boxSize={'100px'} />
    <text>NavBar</text>
</HStack>
  )
}

export default NavBar