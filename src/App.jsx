import './App.css'
import Button from "./components/Button/button.jsx";
import bag1 from './assets/bag_1.png'
import bag2 from './assets/bag_2.png'
import bag3 from './assets/bag_3.png'
import bag4 from './assets/bag_4.png'
import {Bags} from "./components/Bags/Bags.jsx";
import TileReturn from "./components/Tile/Tile.jsx";
import story from './assets/our_story.png'
import brand from './assets/brand.png'

function App() {
  return (
      <>
      <h1>Handbags & Purses</h1>
          <nav>
              <Button
                  type="button"
                  label="to the collection"
                  disabled={false}
              ></Button>
              <Button
                  type="button"
                  label="shop all bags"
                  disabled={false}
              ></Button>
              <Button
                  type="button"
                  label="pre-order"
                  disabled={true}
              ></Button>
          </nav>
<main>
    <Bags
    status="Best seller"
    label="The handy bag"
    price="€ 400,-"
    image={bag1}
    alt="tas 1"
    ></Bags>
    <Bags
        status="Best seller"
        label="The stylish bag"
        price="€ 250,-"
        image={bag2}
        alt="tas 2"
    ></Bags>
    <Bags
        status="New collection"
        label="The simple bag"
        price="€ 300,-"
        image={bag3}
        alt="tas 3"
    ></Bags>
    <Bags
        status="New collection"
        label="The trendy bag"
        price="€ 150,-"
        image={bag4}
        alt="tas 4"
    ></Bags>

</main>
<footer>
    <TileReturn
        label="THE BRAND"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum"
    ></TileReturn>
    <TileReturn
        image={brand}
        alt="brand"
        contains="image"
    ></TileReturn>
    <TileReturn
        image={story}
        alt="story"
        contains="image"
    ></TileReturn>
    <TileReturn
        label="OUR STORY"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum"
    ></TileReturn>
</footer>
      </>
  )
}

export default App
