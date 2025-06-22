
import { HStack, List, ListItem ,Image,Text, Spinner} from '@chakra-ui/react';
import useGenres from '../hooks/useGenres';
import getCroppedImageUrl from '../Services/image-url';
import { spin } from '@chakra-ui/react/dist/types/progress/progress.utils';

const GenreList = () => {
  const {data, isLoading, error}=useGenres();

  if (isLoading) return<Spinner/>;
  return (
<List >
  {data.map((genre) => <ListItem key={genre.id} paddingY='5px'><HStack><Image boxSize='32px'borderRadius={8} src={getCroppedImageUrl(genre.image_background)}
   />
<Text fontSize='lg'>{genre.name}</Text>
   </HStack>
   </ListItem>
  )}
</List>
  )
}

export default GenreList