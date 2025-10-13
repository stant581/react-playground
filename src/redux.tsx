import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { save, remove } from "./locationSlice";
import type { RootState, AppDispatch } from "./store";
import { Button, ListGroup } from "react-bootstrap";



export default function ReduxApp() {
        const [locationName, setLocationName] = useState("");
        const dispatch: AppDispatch = useDispatch();
        const locations = useSelector((state: RootState) => state.location.location);
        const handleSave = () => {
        if (locationName && !locations.includes(locationName)) {
            dispatch(save(locationName));
            setLocationName("");
            }
        };
        const handleRemove = (name: string) => {
        dispatch(remove(name));
        };
        return (
            <div className="text-center">
            <input value={locationName} onChange={e => setLocationName(e.target.value)} />
            <button onClick={handleSave}>Add</button>
            <ListGroup>
            {
            locations.map((loc, idx) => (
                <ListGroup.Item key={idx}>
                        {loc} <Button onClick={() => handleRemove(loc)}>Remove</Button>
              </ListGroup.Item>
            ))
            }
            </ListGroup>
            </div>
        );
}