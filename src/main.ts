import { createApp } from 'vue';
import App from './App.vue';

// 引入 Element Plus
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

// 引入 jvs-excel-ui 核心插件及样式
import JvsExcelUi from 'jvs-excel-ui';
import 'jvs-excel-ui/style.css';

const app = createApp(App);

app.use(ElementPlus);
app.use(JvsExcelUi);

app.mount('#app');
