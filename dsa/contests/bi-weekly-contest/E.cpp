#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int values[n];
    int count = 0;
    for( int  i = 0; i < n ; i++ ){
        cin >> values[i];
    }
    for( int i = 0; i < n ; i++){
        if( (values[i]  != 0  && 18 % values[i] == 0 ) ||  values[i] % 45 == 0){
            count++;
        }
    }
    cout << count;
}
