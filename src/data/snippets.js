export const SNIPPET_CATEGORIES = [
  {
    title: "Data Structures",
    icon: "🗃️",
    color: "#38BDF8",
    snippets: [
      {
        name: "Map / HashMap / Object",
        java: `// Create
Map<String, Integer> map = new HashMap<>();

// Put & Get
map.put("key", 1);
int val = map.get("key");           // 1
int safe = map.getOrDefault("x", 0); // 0

// Check & Remove
map.containsKey("key"); // true
map.remove("key");

// Size & Iterate
map.size();
for (var e : map.entrySet()) {
    e.getKey(); e.getValue();
}`,
        go: `// Create
m := map[string]int{}

// Put & Get
m["key"] = 1
val := m["key"]           // 1
val, ok := m["x"]         // 0, false

// Check & Delete
_, exists := m["key"] // true
delete(m, "key")

// Size & Iterate
len(m)
for k, v := range m {
    _ = k; _ = v
}`,
        javascript: `// Create
const map = new Map();
const obj = {};

// Set & Get
map.set("key", 1);
map.get("key");           // 1
obj["key"] = 1;

// Check & Delete
map.has("key"); // true
map.delete("key");

// Size & Iterate
map.size;
for (const [k, v] of map) {
    // k, v
}`,
      },
      {
        name: "Set",
        java: `// Create
Set<Integer> set = new HashSet<>();

// Add & Check
set.add(1);
set.contains(1); // true

// Remove & Size
set.remove(1);
set.size();

// Iterate
for (int x : set) {
    // x
}`,
        go: `// Create (use map[T]bool)
set := map[int]bool{}

// Add & Check
set[1] = true
_, exists := set[1] // true

// Remove & Size
delete(set, 1)
len(set)

// Iterate
for x := range set {
    _ = x
}`,
        javascript: `// Create
const set = new Set();

// Add & Check
set.add(1);
set.has(1); // true

// Delete & Size
set.delete(1);
set.size;

// Iterate
for (const x of set) {
    // x
}`,
      },
      {
        name: "List / ArrayList / Slice",
        java: `// Create
List<Integer> list = new ArrayList<>();
List<Integer> init = List.of(1, 2, 3);

// Add & Access
list.add(10);          // append
list.add(0, 5);        // insert at index
int val = list.get(0); // 5

// Update & Remove
list.set(0, 99);
list.remove(0);        // by index

// Size, Contains, Sort
list.size();
list.contains(10); // true
Collections.sort(list);`,
        go: `// Create
var s []int
init := []int{1, 2, 3}

// Append & Access
s = append(s, 10)
val := s[0]

// Update & Remove
s[0] = 99
s = append(s[:i], s[i+1:]...) // remove at i

// Length, Contains (manual), Sort
len(s)
// no built-in contains — loop
sort.Ints(s)
slices.Contains(s, 10) // Go 1.21+`,
        javascript: `// Create
const arr = [];
const init = [1, 2, 3];

// Push & Access
arr.push(10);           // append
arr.unshift(5);         // prepend
const val = arr[0];     // 5

// Update & Remove
arr[0] = 99;
arr.splice(i, 1);      // remove at i

// Length, Includes, Sort
arr.length;
arr.includes(10); // true
arr.sort((a, b) => a - b);`,
      },
      {
        name: "Stack",
        java: `// Use Deque as stack
Deque<Integer> stack = new ArrayDeque<>();

// Push & Pop
stack.push(1);
stack.push(2);
int top = stack.pop();   // 2

// Peek & Check
stack.peek();            // 1
stack.isEmpty();         // false
stack.size();`,
        go: `// Use slice as stack
var stack []int

// Push & Pop
stack = append(stack, 1)
stack = append(stack, 2)
top := stack[len(stack)-1] // peek: 2
stack = stack[:len(stack)-1] // pop

// Check
len(stack) == 0 // isEmpty
len(stack)      // size`,
        javascript: `// Use array as stack
const stack = [];

// Push & Pop
stack.push(1);
stack.push(2);
const top = stack.pop();  // 2

// Peek & Check
stack[stack.length - 1];  // 1
stack.length === 0;       // isEmpty
stack.length;`,
      },
      {
        name: "Queue / Deque",
        java: `// Queue (FIFO)
Queue<Integer> q = new LinkedList<>();
q.offer(1);              // enqueue
q.offer(2);
int front = q.poll();    // dequeue: 1
q.peek();                // 2
q.size();
q.isEmpty();

// Deque (double-ended)
Deque<Integer> dq = new ArrayDeque<>();
dq.offerFirst(1);
dq.offerLast(2);
dq.pollFirst(); // 1
dq.pollLast();  // 2`,
        go: `// Queue — use slice (simple)
var q []int
q = append(q, 1)         // enqueue
q = append(q, 2)
front := q[0]; q = q[1:] // dequeue: 1
q[0]                      // peek
len(q)
len(q) == 0

// For production: use container/list
// or a ring buffer for O(1) dequeue`,
        javascript: `// Queue — use array (simple)
const q = [];
q.push(1);              // enqueue
q.push(2);
const front = q.shift(); // dequeue: 1
q[0];                    // peek
q.length;
q.length === 0;

// Deque
q.unshift(0);  // push front
q.push(3);     // push back
q.shift();     // pop front
q.pop();       // pop back`,
      },
      {
        name: "Priority Queue / Heap",
        java: `// Min-heap (default)
PriorityQueue<Integer> minH = new PriorityQueue<>();
minH.offer(3);
minH.offer(1);
int min = minH.poll(); // 1
minH.peek();           // 3

// Max-heap
PriorityQueue<Integer> maxH =
    new PriorityQueue<>(Collections.reverseOrder());
maxH.offer(1);
maxH.offer(3);
int max = maxH.poll(); // 3

minH.size();
minH.isEmpty();`,
        go: `// Use container/heap — implement Interface
// Simpler: use sort + manual sift
import "container/heap"

// IntHeap implements heap.Interface
type IntHeap []int
func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntHeap) Pop() any {
    old := *h; n := len(old)
    x := old[n-1]; *h = old[:n-1]; return x
}
// heap.Push(&h, 3); heap.Pop(&h)`,
        javascript: `// No built-in heap — use sorted insert
// or implement MinHeap class:
class MinHeap {
  constructor() { this.h = []; }
  push(v) {
    this.h.push(v);
    this._bubbleUp(this.h.length - 1);
  }
  pop() {
    const top = this.h[0];
    const last = this.h.pop();
    if (this.h.length > 0) {
      this.h[0] = last;
      this._sinkDown(0);
    }
    return top;
  }
  peek() { return this.h[0]; }
  get size() { return this.h.length; }
}`,
      },
    ],
  },
  {
    title: "Arrays",
    icon: "📐",
    color: "#00E5A0",
    snippets: [
      {
        name: "Creation & Initialization",
        java: `// Fixed-size
int[] arr = new int[10];         // zeros
int[] vals = {1, 2, 3};

// 2D array
int[][] grid = new int[3][4];
int[][] init = {{1,2},{3,4}};

// Fill
Arrays.fill(arr, -1);`,
        go: `// Fixed-size array
var arr [10]int              // zeros

// Slice (dynamic)
vals := []int{1, 2, 3}
s := make([]int, 10)        // len=10, zeros

// 2D slice
grid := make([][]int, 3)
for i := range grid {
    grid[i] = make([]int, 4)
}`,
        javascript: `// Dynamic array
const arr = new Array(10).fill(0);
const vals = [1, 2, 3];

// 2D array
const grid = Array.from(
  {length: 3},
  () => new Array(4).fill(0)
);

// Fill
arr.fill(-1);`,
      },
      {
        name: "Length, Access & Iteration",
        java: `int[] arr = {10, 20, 30};

// Length & access
int n = arr.length;     // 3
int first = arr[0];     // 10

// Index-based loop
for (int i = 0; i < arr.length; i++) {
    arr[i]; // access
}

// Enhanced for
for (int x : arr) {
    // x
}`,
        go: `arr := []int{10, 20, 30}

// Length & access
n := len(arr)        // 3
first := arr[0]      // 10

// Index-based loop
for i := 0; i < len(arr); i++ {
    arr[i] // access
}

// Range loop
for i, v := range arr {
    _ = i; _ = v
}`,
        javascript: `const arr = [10, 20, 30];

// Length & access
const n = arr.length;   // 3
const first = arr[0];   // 10

// Index-based loop
for (let i = 0; i < arr.length; i++) {
    arr[i]; // access
}

// for-of loop
for (const x of arr) {
    // x
}`,
      },
      {
        name: "Sort, Reverse, Copy",
        java: `int[] arr = {3, 1, 2};

// Sort (ascending)
Arrays.sort(arr);          // [1, 2, 3]

// Sort descending (boxed)
Integer[] boxed = {3, 1, 2};
Arrays.sort(boxed, Collections.reverseOrder());

// Reverse (manual or Collections)
Collections.reverse(Arrays.asList(boxed));

// Copy
int[] copy = Arrays.copyOf(arr, arr.length);
int[] sub = Arrays.copyOfRange(arr, 0, 2);`,
        go: `arr := []int{3, 1, 2}

// Sort ascending
sort.Ints(arr)            // [1, 2, 3]
slices.Sort(arr)          // Go 1.21+

// Sort descending
sort.Sort(sort.Reverse(sort.IntSlice(arr)))
slices.SortFunc(arr, func(a, b int) int {
    return b - a
})

// Reverse
slices.Reverse(arr)

// Copy
cp := make([]int, len(arr))
copy(cp, arr)`,
        javascript: `const arr = [3, 1, 2];

// Sort ascending (mutates!)
arr.sort((a, b) => a - b); // [1, 2, 3]

// Sort descending
arr.sort((a, b) => b - a);

// Reverse (mutates)
arr.reverse();

// Copy
const copy = [...arr];
const sub = arr.slice(0, 2);`,
      },
      {
        name: "Subarray & Slicing",
        java: `int[] arr = {10, 20, 30, 40, 50};

// Subarray copy
int[] sub = Arrays.copyOfRange(arr, 1, 4);
// [20, 30, 40] — end is exclusive

// List view for subList
List<Integer> list = new ArrayList<>(
    List.of(10, 20, 30, 40, 50));
List<Integer> view = list.subList(1, 4);`,
        go: `arr := []int{10, 20, 30, 40, 50}

// Slice expression (shares memory)
sub := arr[1:4] // [20, 30, 40]

// Independent copy of slice
cp := make([]int, 3)
copy(cp, arr[1:4])

// Append to sliced copy to avoid aliasing
safe := append([]int{}, arr[1:4]...)`,
        javascript: `const arr = [10, 20, 30, 40, 50];

// slice (new array, end exclusive)
const sub = arr.slice(1, 4);
// [20, 30, 40]

// splice (mutates! removes & returns)
const removed = arr.splice(1, 2);
// removed: [20, 30], arr: [10, 40, 50]`,
      },
    ],
  },
  {
    title: "String Operations",
    icon: "🔤",
    color: "#A78BFA",
    snippets: [
      {
        name: "Length, Access & Substring",
        java: `String s = "hello";

// Length & char access
int n = s.length();          // 5
char c = s.charAt(1);       // 'e'

// Substring (start, end exclusive)
String sub = s.substring(1, 4); // "ell"

// To char array
char[] chars = s.toCharArray();`,
        go: `s := "hello"

// Length (bytes) & rune access
n := len(s)          // 5
b := s[1]            // byte 'e'

// Substring (slice syntax)
sub := s[1:4]        // "ell"

// To rune slice (Unicode-safe)
runes := []rune(s)
r := runes[1]        // 'e'`,
        javascript: `const s = "hello";

// Length & char access
const n = s.length;         // 5
const c = s[1];             // "e"
const c2 = s.charAt(1);    // "e"

// Substring / slice
const sub = s.slice(1, 4); // "ell"
const sub2 = s.substring(1, 4);`,
      },
      {
        name: "Search & Check",
        java: `String s = "hello world";

// Contains & index
s.contains("world");        // true
s.indexOf("world");         // 6
s.indexOf("xyz");           // -1

// Starts/ends with
s.startsWith("hello");      // true
s.endsWith("world");        // true

// Equals (never use ==)
s.equals("hello world");
s.equalsIgnoreCase("HELLO WORLD");`,
        go: `s := "hello world"

// Contains & index
strings.Contains(s, "world")     // true
strings.Index(s, "world")        // 6
strings.Index(s, "xyz")          // -1

// Starts/ends with
strings.HasPrefix(s, "hello")    // true
strings.HasSuffix(s, "world")    // true

// Equals
s == "hello world" // direct comparison`,
        javascript: `const s = "hello world";

// Includes & index
s.includes("world");        // true
s.indexOf("world");         // 6
s.indexOf("xyz");           // -1

// Starts/ends with
s.startsWith("hello");      // true
s.endsWith("world");        // true

// Equals
s === "hello world"; // strict equality`,
      },
      {
        name: "Split, Join & Transform",
        java: `// Split & join
String[] parts = "a,b,c".split(",");
String joined = String.join("-", parts); // "a-b-c"

// Case
"Hi".toUpperCase();    // "HI"
"Hi".toLowerCase();    // "hi"

// Trim
"  hi  ".trim();       // "hi"

// Replace
"aab".replace("a", "x"); // "xxb"`,
        go: `// Split & join
parts := strings.Split("a,b,c", ",")
joined := strings.Join(parts, "-") // "a-b-c"

// Case
strings.ToUpper("Hi")    // "HI"
strings.ToLower("Hi")    // "hi"

// Trim
strings.TrimSpace("  hi  ") // "hi"

// Replace
strings.ReplaceAll("aab", "a", "x") // "xxb"`,
        javascript: `// Split & join
const parts = "a,b,c".split(",");
const joined = parts.join("-"); // "a-b-c"

// Case
"Hi".toUpperCase();    // "HI"
"Hi".toLowerCase();    // "hi"

// Trim
"  hi  ".trim();       // "hi"

// Replace
"aab".replaceAll("a", "x"); // "xxb"`,
      },
      {
        name: "StringBuilder / Buffer",
        java: `// StringBuilder for efficient concatenation
StringBuilder sb = new StringBuilder();
sb.append("hello");
sb.append(" ");
sb.append("world");
String result = sb.toString(); // "hello world"

// With capacity
StringBuilder sb2 = new StringBuilder(100);

// Insert & delete
sb.insert(5, ",");     // "hello, world"
sb.delete(5, 6);       // "hello world"`,
        go: `// strings.Builder for efficient concatenation
var sb strings.Builder
sb.WriteString("hello")
sb.WriteString(" ")
sb.WriteString("world")
result := sb.String() // "hello world"

// With capacity hint
sb.Grow(100)

// fmt.Sprintf for formatting
s := fmt.Sprintf("%s %s", "hello", "world")`,
        javascript: `// Array join pattern (most efficient)
const parts = [];
parts.push("hello");
parts.push(" ");
parts.push("world");
const result = parts.join(""); // "hello world"

// Template literals
const a = "hello";
const b = "world";
const s = \`\${a} \${b}\`;

// concat (less common)
"hello".concat(" ", "world");`,
      },
      {
        name: "String ↔ Number",
        java: `// String → int/double
int n = Integer.parseInt("42");
double d = Double.parseDouble("3.14");

// int/double → String
String s = String.valueOf(42);
String s2 = Integer.toString(42);
String s3 = "" + 42; // shortcut

// char → int (digit value)
int digit = '7' - '0'; // 7`,
        go: `// String → int/float
n, err := strconv.Atoi("42")
d, err := strconv.ParseFloat("3.14", 64)

// int/float → String
s := strconv.Itoa(42)
s2 := fmt.Sprintf("%d", 42)
s3 := strconv.FormatFloat(3.14, 'f', -1, 64)

// byte → digit
digit := s[0] - '0'`,
        javascript: `// String → number
const n = parseInt("42");      // 42
const d = parseFloat("3.14");  // 3.14
const n2 = Number("42");       // 42
const n3 = +"42";              // 42 (unary +)

// Number → string
const s = String(42);
const s2 = (42).toString();
const s3 = \`\${42}\`;

// Char → digit
const digit = "7".charCodeAt(0) - 48;`,
      },
    ],
  },
  {
    title: "Loops & Iteration",
    icon: "🔁",
    color: "#F472B6",
    snippets: [
      {
        name: "Classic For Loop",
        java: `// Standard index loop
for (int i = 0; i < n; i++) {
    // forward
}

// Reverse
for (int i = n - 1; i >= 0; i--) {
    // backward
}

// Step
for (int i = 0; i < n; i += 2) {
    // every other
}`,
        go: `// Standard index loop
for i := 0; i < n; i++ {
    // forward
}

// Reverse
for i := n - 1; i >= 0; i-- {
    // backward
}

// Step
for i := 0; i < n; i += 2 {
    // every other
}`,
        javascript: `// Standard index loop
for (let i = 0; i < n; i++) {
    // forward
}

// Reverse
for (let i = n - 1; i >= 0; i--) {
    // backward
}

// Step
for (let i = 0; i < n; i += 2) {
    // every other
}`,
      },
      {
        name: "Enhanced / Range / For-of",
        java: `// Enhanced for (arrays & iterables)
for (int x : arr) {
    // x = element
}

// For each with List
for (String s : list) {
    // s = element
}

// forEach lambda
list.forEach(x -> {
    // x = element
});`,
        go: `// Range over slice (index + value)
for i, v := range arr {
    // i = index, v = value
}

// Range — value only
for _, v := range arr {
    // v = value
}

// Range — index only
for i := range arr {
    // i = index
}`,
        javascript: `// for-of (values)
for (const x of arr) {
    // x = element
}

// forEach (index + value)
arr.forEach((val, idx) => {
    // idx, val
});

// for-in (keys — use for objects)
for (const key in obj) {
    // key = property name
}`,
      },
      {
        name: "While Loop",
        java: `// While
int i = 0;
while (i < n) {
    i++;
}

// Do-while (runs at least once)
do {
    i++;
} while (i < n);

// Infinite loop
while (true) {
    if (condition) break;
}`,
        go: `// While equivalent
i := 0
for i < n {
    i++
}

// No do-while — use for + break
for {
    i++
    if i >= n {
        break
    }
}

// Infinite loop
for {
    if condition {
        break
    }
}`,
        javascript: `// While
let i = 0;
while (i < n) {
    i++;
}

// Do-while (runs at least once)
do {
    i++;
} while (i < n);

// Infinite loop
while (true) {
    if (condition) break;
}`,
      },
      {
        name: "Iterating Map / Set",
        java: `// Map — entrySet
for (var e : map.entrySet()) {
    e.getKey();
    e.getValue();
}

// Map — keys only
for (String k : map.keySet()) {
    // k
}

// Set
for (int x : set) {
    // x
}`,
        go: `// Map — key + value
for k, v := range m {
    _ = k; _ = v
}

// Map — keys only
for k := range m {
    _ = k
}

// Set (map[T]bool)
for x := range set {
    _ = x
}`,
        javascript: `// Map
for (const [k, v] of map) {
    // k, v
}
// or
map.forEach((val, key) => {});

// Set
for (const x of set) {
    // x
}

// Object entries
for (const [k, v] of Object.entries(obj)) {
    // k, v
}`,
      },
    ],
  },
];
