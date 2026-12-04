import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    // Save the search text, trimmed and lowercased
    onSearch = (event) => {
        this.setState({ search: event.target.value.trim().toLowerCase() });
    }

    // Save the selected dropdown option ("All", "Fruit" or "Vegetable")
    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    // An item passes when it matches both the search text and the selected type
    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);
        const matchesType = this.state.type === "All"
            || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        return (
            <div className="filter-list">
                <h1>Produce Search</h1>
                <DropdownButton id="produce-type" title="Filter" onSelect={this.onFilter}>
                    <Dropdown.Item eventKey="All">All</Dropdown.Item>
                    <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
                    <Dropdown.Item eventKey="Vegetable">Vegetables</Dropdown.Item>
                </DropdownButton>
                <input type="text" placeholder="Search" onChange={this.onSearch} />
                <ul>
                    {this.props.items.filter(this.filterItem).map(item =>
                        <li key={item.name}>{item.name}</li>
                    )}
                </ul>
            </div>
        );
    }
}

export default FilteredList;
