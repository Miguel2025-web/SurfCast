    //Arquivo de configuração alias
import * as path from 'path';
import moduleAlias from 'module-alias';

    //Importando arquivos de configurações no diretório do nodemodules
const files = path.resolve(__dirname, ' ../../');

//Adicionando Alias
moduleAlias.addAliases({
    '@src': path.join(files, 'src'),
    '@test': path.join(files, 'test')
});

