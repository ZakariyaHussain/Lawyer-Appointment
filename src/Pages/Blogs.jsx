import React from 'react';

const Blogs = () => {
    return (
        <>
            <div className='px-20 my-10 mx-auto'>
                <div className='bg-[#0F0F0F05] text-center rounded-2xl p-18 space-y-4'>
                    <h2 className='text-4xl font-extrabold text-[#0F0F0F]'>Blogs</h2>
                </div>
                <div className='mt-6 space-y-2'>
                    {/* Q.1 */}
                    <div className="collapse bg-base-100 border border-base-300">
                        <input type="radio" name="my-accordion-1" defaultChecked />
                        <div className="collapse-title font-semibold">What is useState and how does it work in React?</div>
                        <div className="collapse-content text-sm"><span className='text-xl font-bold'>useState:</span> The useState Hook is a fundamental tool in React for managing state within functional components. It allows you to declare state variables that can be updated and trigger re-renders of the component when their values change.<br></br>
                            <span className='text-xl font-bold'>Working Process of useState:</span> useState takes an initial value as an argument and returns an array containing two elements: the current state value and a function to update it. The state variable can hold any JavaScript data type, including strings, numbers, booleans, arrays, and objects.
                            When the state update function is called, React schedules a re-render of the component. During this re-render, React updates the state variable with the new value and executes the component function again, reflecting the changes in the UI.</div>
                    </div>
                    {/* Q.2 */}
                    <div className="collapse bg-base-100 border border-base-300">
                        <input type="radio" name="my-accordion-1" />
                        <div className="collapse-title font-semibold">What is the purpose of useEffect in React?</div>
                        <div className="collapse-content text-sm"><span className='text-xl font-bold'>Purpose of useEffect:</span> The useEffect hook in React serves to manage side effects within functional components. Side effects encompass actions that interact with elements outside the component's normal rendering flow, such as fetching data from an API, directly manipulating the DOM, or setting up timers.
                            useEffect essentially replaces lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount found in class components. It allows developers to perform actions after the component renders, and optionally, to control when these actions are re-executed based on changes in specified dependencies. </div>
                    </div>
                    {/* Q.3 */}
                    <div className="collapse bg-base-100 border border-base-300">
                        <input type="radio" name="my-accordion-1" />
                        <div className="collapse-title font-semibold">What is a custom hook in React and when should you use one?</div>
                        <div className="collapse-content text-sm"><span className='text-xl font-bold'>Custom hook:</span> A custom hook in React is a JavaScript function, whose name starts with "use", that can call other hooks. It encapsulates stateful logic and side effects that can be reused across multiple components.<br></br>
                            <span className='text-xl font-bold'>Custom hooks should be used when:</span>
                            You have component logic that needs to be shared between multiple components.
                            A component is becoming too large and complex, and extracting some of the logic into a custom hook can make it more manageable.
                            You want to abstract away complex logic behind a simple interface.
                            You want to make your code more readable and maintainable.</div>
                    </div>
                    {/* Q.4 */}
                    <div className="collapse bg-base-100 border border-base-300">
                        <input type="radio" name="my-accordion-1" />
                        <div className="collapse-title font-semibold">Difference between controlled and uncontrolled components. Which one is better?</div>
                        <div className="collapse-content text-sm"><span className='text-xl font-bold'>Controlled Components:</span><br></br>
                            State Management: The React component directly manages the state of the form input element.<br></br>
                            Value Source: The value of the input element is derived from the component's state.<br></br>
                            Update Mechanism: When the input value changes, the component's state is updated using setState(), which triggers a re-render and updates the UI.<br></br>
                            Validation: Easier to implement validation logic, as the state can be accessed and modified directly.<br></br>
                            Flexibility: Offers more control and flexibility, especially for dynamic forms or complex interactions.<br></br>
                            React State: Managed by React, making them more predictable and easier to reason about.<br></br>
                            <span className='text-xl font-bold'>Uncontrolled Components:</span><br></br>
                            State Management:
                            The form input element manages its own state within the DOM.<br></br>
                            Value Source:
                            The value of the input element is accessed directly from the DOM using refs.<br></br>
                            Update Mechanism:
                            The input element's value is updated directly by the user's actions in the DOM.<br></br>
                            Validation:
                            Validation can be more challenging to implement, as the state is not directly managed by the component.<br></br>
                            Simplicity:
                            Simpler to implement for basic forms where direct interaction with the input value is not required.<br></br>
                            DOM-based:
                            Less reliance on React's state management, making them potentially more performant for simpler scenarios.<br></br>
                            <span className='text-xl font-bold'>Which is Better: </span><br></br>
                            The "better" choice depends on the specific use case:<br></br>
                            Controlled Components:
                            Generally preferred for most React applications, especially those involving dynamic forms, validation, or complex interactions. They provide more predictability, consistency, and flexibility.<br></br>
                            Uncontrolled Components:
                            Suitable for simpler forms where direct interaction with the input value is not needed, or when migrating from traditional HTML forms. They can be slightly simpler to implement and may offer some performance advantages in certain cases.</div>
                    </div>
                    {/* Q.5 */}
                    <div className="collapse bg-base-100 border border-base-300">
                        <input type="radio" name="my-accordion-1" />
                        <div className="collapse-title font-semibold">Tell us something about useFormStatus() in React.</div>
                        <div className="collapse-content text-sm"><span className='text-xl font-bold'>useFormStatus: </span><br></br>The useFormStatus Hook returns an object with the following properties:<br></br>
                            pending: A boolean that indicates if the parent is pending submission.<br></br>
                            data: An object implementing the FormData interface that contains the data being submitted.<br></br>
                            method: A string value of either "get" or "post".<br></br>
                            action: A reference to the function passed to the action prop on the parent </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Blogs;