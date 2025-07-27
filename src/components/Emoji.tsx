import { Image,ImageProps} from '@chakra-ui/react';
import  bullsEye  from '../assets/bulls-eye.webp';
import thumbsUp from '../assets/thumbs-Up.webp';
import meh from '../assets/meh.webp';

interface props {
    rating: number;
}
const Emoji = ({rating}:props) => {
    if (rating < 3) return null;

    const emojiMap :{[key:number]:ImageProps}={
        3:{src:meh,alt:'meh',boxSize:'25px'},
         4:{src:thumbsUp,alt:'recommended',boxSize:'25px'},
          5:{src:bullsEye,alt:'exceptional',boxSize:'25px'},
                                                                                                                                           
    }
      return (
        <Image {...emojiMap[rating]} marginTop={1}  />
  )
}

export default Emoji