import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import type { MetersStoreInstance } from '../model';
import { MetersErrorBar } from './components/MetersErrorBar';
import { MetersPagination } from './components/MetersPagination';
import { MetersTable } from './components/MetersTable';
import { Page, Shell, TablePanel, Title } from './components/MetersTable.styles';

type MetersPageProps = {
  store: MetersStoreInstance;
};

export const MetersPage = observer(function MetersPage({
  store,
}: MetersPageProps) {
  useEffect(() => {
    store.loadPage(0);
  }, [store]);

  return (
    <Page>
      <Shell>
        <Title>Список счетчиков</Title>

        <TablePanel>
          <MetersTable store={store} />

          {store.error ? (
            <MetersErrorBar
              error={store.error}
              onRetry={() => store.loadPage(store.offset)}
            />
          ) : null}

          <MetersPagination
            currentPage={store.currentPage}
            isLoading={store.isLoading}
            pageSize={store.pageSize}
            totalPages={store.totalPages}
            onPageChange={store.loadPage}
          />
        </TablePanel>
      </Shell>
    </Page>
  );
});
