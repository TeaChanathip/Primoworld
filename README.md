# Description
This repository is the question #13 from the Primo World's pre-interview form. The problem is to implement an function that merge three sorted arrays, then returns sorted array by ascending. The interface of the function should look like the below:
```
merge (int[] collection_1, int[] collection_2, int[] collection_3) : int []

Given:
     collection_1, collection_3 already sorted from min(0) to max
     collection_2 already sorted from max to min(0)
```

# How to setup the dependencies
The fist step is to verify that your [Node.js](https://nodejs.org/en/download) supports `nodenext` module resolution strategy (I recommend Node.js version 16+). You can verify your Node.js version by using the following command:
```
node -v
``` 

After verifying, you should be able to install the dependencies by using the following command:
```
npm install
```

# How to run the code
Before running the code inside [index.ts](./src/index.ts), we must build the project by using the following command:
```
npm run build
```

To run the code, we can use the following command:
```
npm run start
```

The result from running the code should look like the below:
```
collection_1: -10,-5,-3,4,7
collection_2: 6,5,2,-6
collection_3: 0,1,3
merged collection: -10,-6,-5,-3,0,1,2,3,4,5,6,7
```

# How to run the unit test
I use jest for unit testing. To run it, we can simply use the following command:
```
npm run test
```
For more details of the test cases, please check the [test file](src/merge.test.ts).
