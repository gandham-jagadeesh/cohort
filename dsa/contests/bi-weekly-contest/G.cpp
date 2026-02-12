#include <iostream>
using namespace std;
int main(){
    long long   n;
    cin >> n;
    int count = 0;
    if( n == 0){
        count++;
    }
    while( n > 0){
        int digit =  n % 10;
        if( digit == 0){
            count++;
        }
        n = n / 10;
    }
    cout << count << endl;
}
