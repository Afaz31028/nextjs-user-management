"use client";
import {FloppyDisk} from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { redirect } from "next/dist/server/api-utils";

const NewUserPage = () => {

    const onSubmit=async( e)=>{
        e.preventDefault();

        const formData= new FormData(e.target);
        const newUser= Object.fromEntries(formData.entries());
        console.log(newUser)

        const req = await fetch('http://localhost:8000/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })

        const res= await req.json();

        if(res.success){
            alert("Successfully new user created");
            // redirect('/users');
            window.location.href= "/users";
        }
    }

    return (
        <div>
            <h1>Create new User!!</h1>
            <div className="mt-10">
                <Form className="w-full max-w-96" onSubmit={onSubmit}>
      <Fieldset>
        <FieldGroup>
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Name</Label>
            <Input placeholder="John Doe" />
            <FieldError />
          </TextField>
          <TextField isRequired name="email" type="email">
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
        </FieldGroup>
        <Fieldset.Actions>
          <Button type="submit">
            <FloppyDisk />
            Create New user
          </Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
            </div>
        </div>
    );
};

export default NewUserPage;