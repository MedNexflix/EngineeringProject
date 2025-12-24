import { PublicClientApplication, Configuration } from '@azure/msal-browser';
import { User, AuthResult } from '../types';

// MSAL configuration
const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_AZURE_CLIENT_ID || '',
    authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AZURE_TENANT_ID || 'common'}`,
    redirectUri: import.meta.env.VITE_AZURE_REDIRECT_URI || window.location.origin,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
};

class AuthenticationService {
  private msalInstance: PublicClientApplication;

  constructor() {
    this.msalInstance = new PublicClientApplication(msalConfig);
  }

  async initialize(): Promise<void> {
    await this.msalInstance.initialize();
  }

  async signInWithMicrosoft(): Promise<AuthResult> {
    try {
      const response = await this.msalInstance.loginPopup({
        scopes: ['openid', 'profile', 'email'],
      });

      if (response.account) {
        const user: User = {
          id: response.account.homeAccountId,
          email: response.account.username,
          name: response.account.name || response.account.username,
        };

        return { user };
      }

      return { user: null, error: 'Authentication failed' };
    } catch (error) {
      console.error('Authentication error:', error);
      return { user: null, error: 'Authentication failed' };
    }
  }

  async signOut(): Promise<void> {
    try {
      await this.msalInstance.logoutPopup();
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  getCurrentUser(): User | null {
    const accounts = this.msalInstance.getAllAccounts();
    if (accounts.length > 0) {
      const account = accounts[0];
      return {
        id: account.homeAccountId,
        email: account.username,
        name: account.name || account.username,
      };
    }
    return null;
  }

  onAuthStateChange(callback: (user: User | null) => void): () => void {
    // This is a simplified implementation
    // In a real app, you'd want to listen to MSAL events
    const checkAuth = () => {
      const user = this.getCurrentUser();
      callback(user);
    };

    // Check immediately
    checkAuth();

    // Return cleanup function
    return () => {
      // Cleanup if needed
    };
  }

  async getCurrentUserToken(): Promise<string | null> {
    try {
      const accounts = this.msalInstance.getAllAccounts();
      if (accounts.length > 0) {
        const response = await this.msalInstance.acquireTokenSilent({
          scopes: ['openid', 'profile', 'email'],
          account: accounts[0],
        });
        return response.accessToken;
      }
    } catch (error) {
      console.error('Token acquisition error:', error);
    }
    return null;
  }
}

export const authService = new AuthenticationService();
export default authService;