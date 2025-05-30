import axios from "axios";

export default axios.create({
    baseURL:'https://api.rawg.io/api/games/{game_pk}/additions',
    params:{
        key:'6786675c89d542dd8a0b4e1a336c5141'
    }
})