import React, { Component, createRef } from "react";
import "./NestedCheckbox.css";

const data = {
  fruits: ["Apple", "Banana", "Orange"],
  vegetables: ["Carrot", "Broccoli", "Potato"],
};

class NestedCheckbox extends Component {
  constructor(props) {
    super(props);
    const initial = {};
    Object.keys(data).forEach((category) => {
      data[category].forEach((item) => {
        initial[`${category}-${item}`] = false;
      });
    });
    this.state = { checkedItems: initial };
    this.selectAllRef = createRef();
    this.categoryRefs = {};
    Object.keys(data).forEach((category) => {
      this.categoryRefs[category] = createRef();
    });
  }

  componentDidUpdate() {
    if (this.selectAllRef.current) {
      this.selectAllRef.current.indeterminate =
        !this.areAllChecked() && !this.areNoneChecked();
    }
    Object.keys(data).forEach((category) => {
      const state = this.getCategoryState(category);
      if (this.categoryRefs[category].current) {
        this.categoryRefs[category].current.indeterminate = state.indeterminate;
      }
    });
  }

  areAllChecked = () =>
    Object.values(this.state.checkedItems).length > 0 &&
    Object.values(this.state.checkedItems).every(Boolean);

  areNoneChecked = () =>
    Object.values(this.state.checkedItems).every((v) => !v);

  handleSelectAll = (e) => {
    const updated = {};
    Object.keys(this.state.checkedItems).forEach((key) => {
      updated[key] = e.target.checked;
    });
    this.setState({ checkedItems: updated });
  };

  handleCategoryChange = (category, checked) => {
    const updated = { ...this.state.checkedItems };
    data[category].forEach((item) => {
      updated[`${category}-${item}`] = checked;
    });
    this.setState({ checkedItems: updated });
  };

  handleItemChange = (category, item, checked) => {
    this.setState({
      checkedItems: {
        ...this.state.checkedItems,
        [`${category}-${item}`]: checked,
      },
    });
  };

  getCategoryState = (category) => {
    const items = data[category].map(
      (item) => this.state.checkedItems[`${category}-${item}`]
    );
    const allChecked = items.every(Boolean);
    const noneChecked = items.every((v) => !v);
    return { checked: allChecked, indeterminate: !allChecked && !noneChecked };
  };

  render() {
    return (
      <div className="checkbox-container">
        <h2 className="title">Nested Checkbox</h2>
        <label className="checkbox-label select-all">
          <input
            type="checkbox"
            ref={this.selectAllRef}
            checked={this.areAllChecked()}
            onChange={this.handleSelectAll}
          />
          Select All
        </label>
        {Object.keys(data).map((category) => {
          const categoryState = this.getCategoryState(category);
          return (
            <div key={category} className="category">
              <label className="checkbox-label category-label">
                <input
                  type="checkbox"
                  ref={this.categoryRefs[category]}
                  checked={categoryState.checked}
                  onChange={(e) =>
                    this.handleCategoryChange(category, e.target.checked)
                  }
                />
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </label>
              <div className="items">
                {data[category].map((item) => (
                  <label key={item} className="checkbox-label item-label">
                    <input
                      type="checkbox"
                      checked={
                        this.state.checkedItems[`${category}-${item}`] || false
                      }
                      onChange={(e) =>
                        this.handleItemChange(category, item, e.target.checked)
                      }
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}

export default NestedCheckbox;