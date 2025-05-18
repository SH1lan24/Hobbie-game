import { HStack, Image } from '@chakra-ui/react'
import logo from '../assets/shilan.jpg'

const NavBar = () => {
  return (
<HStack>
    <Image src={logo} boxSize={'60px'} />
    <text>NavBar</text>
</HStack>
  )
}

export default NavBar