var ListNode = /** @class */ (function () {
    function ListNode(val, next) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
    return ListNode;
}());

function addTwoNumbers(l1, l2) {
    var dummy = new ListNode(0);
    var current = dummy;
    var carry = 0;
    while (l1 !== null || l2 !== null || carry !== 0) {
        var val1 = l1 !== null ? l1.val : 0;
        var val2 = l2 !== null ? l2.val : 0;
        var total = val1 + val2 + carry;
        var digit = total % 10;
        carry = Math.floor(total / 10);
        current.next = new ListNode(digit);
        current = current.next;
        if (l1 !== null)
            l1 = l1.next;
        if (l2 !== null)
            l2 = l2.next;
    }
    return dummy.next;
}
// --- Helper functions for testing ---
function createList(arr) {
    if (arr.length === 0)
        return null;
    var head = new ListNode(arr[0]);
    var current = head;
    for (var i = 1; i < arr.length; i++) {
        current.next = new ListNode(arr[i]);
        current = current.next;
    }
    return head;
}
function listToArray(head) {
    var result = [];
    while (head !== null) {
        result.push(head.val);
        head = head.next;
    }
    return result;
}
// --- Test Example ---
var l1 = createList([2, 4, 3]);
var l2 = createList([5, 6, 4]);
var result = addTwoNumbers(l1, l2);
console.log(listToArray(result)); // Expected: [7, 0, 8]
