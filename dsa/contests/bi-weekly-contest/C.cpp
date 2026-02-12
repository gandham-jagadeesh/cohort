#include <iostream>
using namespace std;
int main(){
    int  n;
    cin >> n;
    int second_last_digit = 0;
    int last_digit = 0;
    int count = 0;
    while((n > 0 && count !=2)){
        int digit  = n % 10;
        second_last_digit = last_digit;
        last_digit = digit;
        n = n / 10;
        count++;
    }
    cout << second_last_digit << endl;
}