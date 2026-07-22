import { Route, Switch, Router as WouterRouter } from 'wouter';
import { CartProvider } from './context/CartContext';
import { SearchProvider } from './context/SearchContext';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { CartDrawer } from './components/CartDrawer';
import { AISupportWidget } from './components/AISupportWidget';
import { Home } from './pages/Home';
import { CategoryPage } from './pages/CategoryPage';
import { SubcategoryPage } from './pages/SubcategoryPage';

function NotFound() {
  return (
    <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center bg-background">
      <h1 className="text-4xl font-bold text-foreground font-cairo mb-2">الصفحة غير موجودة</h1>
      <p className="text-muted-foreground font-outfit mb-6">404 - Page Not Found</p>
      <a href="/" className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-colors font-cairo">
        العودة للرئيسية / Go Home
      </a>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/category/:slug" component={CategoryPage} />
      <Route path="/category/:slug/:sub" component={SubcategoryPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <SearchProvider>
      <CartProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <div className="relative flex min-h-screen flex-col bg-background selection:bg-primary/20 selection:text-primary">
            <SplashScreen />
            <Header />
            <main className="flex-1">
              <Router />
            </main>
            <CartDrawer />
            <AISupportWidget />
          </div>
        </WouterRouter>
      </CartProvider>
    </SearchProvider>
  );
}

export default App;
