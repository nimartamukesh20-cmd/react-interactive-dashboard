import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: "",
            type: "All"
        };
    }

    onSearch = (event) => {
        this.setState({
            search: event.target.value.trim().toLowerCase()
        });
    };

    onFilter = (eventKey) => {
        this.setState({
            type: eventKey
        });
    };

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);

        const matchesType = this.state.type === "All"
            || item.type === this.state.type;

        return matchesSearch && matchesType;
    };

    render() {
        const selectedType = this.state.type === "Vegetable"
            ? "Vegetables"
            : this.state.type;

        return (
            <section className="card filtering" aria-labelledby="filter-heading">
                <h2 id="filter-heading">Find produce</h2>
                <div className="filter-toolbar">
                    <div className="search-field">
                        <label htmlFor="produce-search">Search produce</label>
                        <input
                            id="produce-search"
                            className="form-control"
                            type="search"
                            value={this.state.search}
                            onChange={this.onSearch}
                            placeholder="For example, apple"
                            autoComplete="off"
                        />
                    </div>
                    <div className="category-control">
                        <span className="control-label" id="category-label">Category</span>
                        <DropdownButton
                            id="produce-type"
                            title="Filter"
                            onSelect={this.onFilter}
                            aria-labelledby="category-label"
                        >
                            <MenuItem eventKey="All">All</MenuItem>
                            <MenuItem eventKey="Fruit">Fruit</MenuItem>
                            <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                        </DropdownButton>
                    </div>
                </div>
                <p className="filter-status" aria-live="polite">
                    Showing category: <strong>{selectedType}</strong>
                </p>
                {this.props.items.filter(this.filterItem).length === 0 ? (
                    <p className="empty-state" role="status">
                        No produce items match your search and category. Try changing either filter.
                    </p>
                ) : (
                    <List items={this.props.items.filter(this.filterItem)} />
                )}
            </section>
        );
    }
}

export default FilteredList;
