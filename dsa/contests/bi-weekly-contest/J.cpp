#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    for( int i = n; i >= 0 ; i++){
        int spaces = n - i;
        for( ; spaces < n; i++){
            cout << " " << endl;
        }
        for( int j = i ; i >= 0 ; i++){
            cout << "."; 
        }
    }
}
