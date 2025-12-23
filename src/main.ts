import { Player } from '@galacean/effects';
import '@galacean/effects-plugin-spine';

const player = new Player({
  container: document.getElementById('J-Container'),
});

player.loadScene('https://mdn.alipayobjects.com/mars/afts/file/A*s8sCTIvrgxUAAAAAAAAAAAAADlB4AQ');
  
