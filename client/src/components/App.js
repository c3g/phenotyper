import { Component } from 'inferno';

import Logo from './logo';
import SearchBox from './SearchBox';

class App extends Component {
  state = {
  }

  onSelectTerm = (term) => {
    console.log(term)
  }

  render() {

    return (
      <div className='App'>
        <div className='App__content'>

          <Logo className='App__logo' width='80' height='80' />

          <div className='App__title'>Welcome to Phenotyper</div>

          <SearchBox
            onSubmit={this.onSelectTerm}
          />

        </div>
      </div>
    );
  }
  }

export default App;
