const DoublyLinkedList = class {
    constructor() {
        this.head = null;
        this.tail = null;
    }
    first(node) {
        if (node === this.head) {
            return;
        }

        this._remove(node);
        this.unshift(node);
    }

    unshift(node) {
        /*
            # push() method를 대체한다.

        {key , value} Object를 매개변수로 받고
        해당 Object에 next, prev 등의 property를 추가해준다.
            # Doubly Linked List 형식으로 만들어줌

        가장 최신 Node를 head에 담고, 그 다음 Node를 next에 저장한다.
            # 오래된 Node를 next에 저장하고, 최신 Node를 prev에 저장하는게 특징이다.
            # 즉, head Node의 next는 언제나 Null이며, tail Node의 prev 또한 Null이다.
         */

        node.next = null;
        node.prev = this.head;

        if (this.head) {
            this.head.next = node;
        }

        this.head = node;

        if (!this.tail) {
            this.tail = node;
        }

        return node;
        // 이중 연결리스트 형식의 객체(Node)를 반환한다.
    }
    _remove(node) {
        const { next, prev } = node;

        next.prev = prev;

        if (prev) {
            prev.next = next;
        }
        if (node === this.tail) {
            this.tail = next;
        }
        node.next = null;
        node.prev = null;

        return node;
    }

    pop() {
        // 가장 오래된 Node(= tail)를 삭제하는 메서드
        return this._remove(this.tail);
    }
};

// 위에는 이중 연결리스트 구현
// LRU Cache 구현을 위해서는 이중 연결리스트에 대한 선행 학습이 필수이다.

// 밑에는 LRU Cache 구현

const internal = {
    max: 1000,
    supported: new Set(["undefined", "boolean", "number", "string"]),
};

const LRUCache = class {
    constructor(max) {
        this.capacity = max || internal.max;
        this.cache = new Map();
        this.order = new DoublyLinkedList();
    }

    get length() {
        return this.cache.size;
    }
    set(key, value) {
        if (key !== null && !internal.supported.has(typeof key)) return;

        let node = this.cache.get(key);

        if (node) {
            // 이미 Chache에 key 값이 있다면
            // value를 들어온 매개변수 값으로 바꾸고 해당 Node를 Head로 이동시킴
            node.value = value;
            this.order.first(node);
            return;
        }
        node = this.order.unshift({ key, value });
        // unshift() 메서드에서 입력받은 Object를 기반으로
        // Node형식(next , prev 등)을 만들고 반환받는다.
        this.cache.set(key, node);
        this._compact();
    }

    get(key) {
        const node = this.cache.get(key);
        if (node) {
            this.order.first(node);
            // 해시맵에 저장된 Cache를 사용함
            // first()함수로 사용된 key : value를 최상단(Head)으로 보냄
            return "???";
            // hapi/hore 모듈을 사용한다.
            // 이건... 일단 보류
        }
    }

    _compact() {
        // Cache자료구조의 크기가 Capacity보다 클 경우
        // 가장 오래된 Data를 삭제하는 함수

        // set() 메서드가 실행될 때 같이 실행될 수 있다.
        // Cache자료구조에 이미 해당 key값이 있다면 실행되지 않는다.
        if (this.cache.size > this.capacity) {
            const node = this.order.pop();
            this.cache.delete(node.key);
        }
    }
};

const test = new LRUCache();

test.set("a", "123");
test.set("b", "456");
test.set("c", "789");
console.log(test);
console.log(test.length);
