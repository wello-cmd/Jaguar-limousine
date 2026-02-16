// Minimal mock for jQuery
const jQuery = function(selector) {
    if (selector instanceof jQuery) return selector;
    return new jQuery.fn.init(selector);
};

jQuery.fn = jQuery.prototype = {
    init: function(selector) {
        if (typeof selector === 'string') {
            if (selector.startsWith('<')) {
                // simple html creation mock
                this[0] = {
                    tagName: 'SPAN',
                    className: '',
                    attributes: {},
                    children: [],
                    style: {},
                    setAttribute: function(k, v) { this.attributes[k] = v; },
                    getAttribute: function(k) { return this.attributes[k]; },
                    hasAttribute: function(k) { return k in this.attributes; },
                    classList: { add: () => {}, remove: () => {} }
                };
                this.length = 1;
            } else {
                // simple selector mock
                this.length = 0;
            }
        } else {
            this[0] = selector;
            this.length = 1;
        }
        return this;
    },
    on: function(event, handler) { this.handler = handler; return this; },
    trigger: function(event) { if (this.handler) this.handler(); return this; },
    find: function(selector) {
        // mocked find
        return new jQuery([]);
    },
    val: function(v) {
        if (v !== undefined) { this[0].value = v; return this; }
        return this[0].value;
    },
    before: function() {},
    hide: function() {},
    data: function() { return {}; }
};

// Mock select element
const selectElement = {
    value: 'test-val',
    options: [
        { value: 'test-val', textContent: 'Test Value', hasAttribute: () => true, getAttribute: () => 'test-val' },
        { value: 'other', textContent: 'Other', hasAttribute: () => true, getAttribute: () => 'other' }
    ],
    attributes: []
};

// The function to test (simplified extract)
function testUpdate() {
    var select = jQuery(selectElement);
    var container = jQuery('<span></span>');

    // Mock container methods specific for our test
    container.find = function(sel) {
        if (sel.includes('pagelayer-pen-selected')) return new jQuery([]); // initially nothing selected
        if (sel.includes('data-value="test-val"')) {
            return new jQuery({
                getAttribute: () => 'test-val',
                classList: { add: () => {} },
                parentNode: { children: [] }
            });
        }
        if (sel.includes('pagelayer-pen-picker-item')) {
             // return first item if asked for first
             var item = { getAttribute: () => 'test-val' };
             var res = new jQuery(item);
             res[0] = item;
             return res;
        }
        return new jQuery([]);
    };

    // Original buggy implementation
    container.on('update', function(){
        console.log("Running update handler");
        var item = container.find('.pagelayer-pen-selected');

        if(item.length < 1){
            console.log("No selected item found, falling back to first");
            item = container.find('.pagelayer-pen-picker-item').first();
        } else {
            console.log("Found selected item");
        }

        // selectItem logic omitted for brevity, just logging result
        if (item.length > 0) {
             console.log("Selected item with value: " + item[0].getAttribute('data-value'));
        } else {
             console.log("No item selected");
        }
    });

    container.trigger('update');
}

testUpdate();
